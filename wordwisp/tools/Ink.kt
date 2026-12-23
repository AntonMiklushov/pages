// SVG adapter for Wordwisp's Wheel.kt (GPL-3.0). Compiled together by build-ink.py.
@file:OptIn(ExperimentalJsExport::class)
import kotlin.math.*

private class Offset(val x: Float, val y: Float) {
    operator fun plus(v: Offset) = Offset(x+v.x, y+v.y)
    operator fun minus(v: Offset) = Offset(x-v.x, y-v.y)
    operator fun times(t: Float) = Offset(x*t, y*t)
    operator fun div(t: Float) = Offset(x/t, y/t)
    fun getDistance() = sqrt(x*x+y*y)
}
private class Rect(val center: Offset, val radius: Float)

// Keep subpaths counterclockwise, so nonzero filling combines all strokes.
private class Path {
    val data = StringBuilder()
    fun point(x: Float, y: Float) {
        data.append(round(x*100)/100).append(' ').append(round(y*100)/100)
    }
    fun moveTo(x: Float, y: Float) { data.append('M'); point(x,y) }
    fun lineTo(x: Float, y: Float) { data.append('L'); point(x,y) }
    fun cubicTo(a: Float,b: Float,c: Float,d: Float,x: Float,y: Float) {
        data.append('C'); point(a,b); data.append(' '); point(c,d); data.append(' '); point(x,y)
    }
    fun close() { data.append('Z') }
    fun arcTo(rect: Rect, start: Float, sweep: Float, move: Boolean) {
        val angle = (start+sweep)*PI.toFloat()/180
        val r = rect.radius
        data.append('A'); point(r,r)
        data.append(if (abs(sweep)>180) " 0 1 0 " else " 0 0 0 ")
        point(rect.center.x+r*cos(angle),rect.center.y+r*sin(angle))
    }
}
private fun Path.circlePath(c: Offset, r: Float) {
    if (r <= 0f) return
    moveTo(c.x+r,c.y)
    data.append('A'); point(r,r); data.append(" 0 1 0 "); point(c.x-r,c.y)
    data.append('A'); point(r,r); data.append(" 0 1 0 "); point(c.x+r,c.y)
    close()
}

private val outlines = Goo()
// Each triple in [xy] contains a glyph position and its growth, or a negative finger cap.
// [reach] below 1 is a released trail. It rewinds one link at a time as in PlayArea: the
// finger tail first, then from the tip, so no disc is ever carried sideways.
@JsExport
fun drawTrail(xy: FloatArray, spacing: Float, diameter: Float, scale: Float, reach: Float): String {
    val path = Path()
    val cap = fingerCapRadius*scale
    val range = maxOf(1f,diameter-spacing)
    val released = reach < 1f
    val links = (0 until xy.size/3).count { xy[3*it+2] >= 0f }
    outlines.shapes = 0
    var prev: Offset? = null
    var radius = 0f
    for (i in xy.indices step 3) {
        val target = Offset(xy[i],xy[i+1])
        val growth = xy[i+2]
        val last = prev
        if (growth < 0f && last != null) {
            // The offset is from the tip, so the released tail travels with it.
            val tip = Offset(xy[i-3],xy[i-2])
            val at = if (released) last+(target-tip)*(1f-(1f-reach)*links).coerceAtLeast(0f) else target
            val r = -growth*cap*reach
            val length = (at-last).getDistance()
            if (length+r>radius) path.tailShape(outlines,last,radius,at,r,(length-spacing)/range)
            continue
        }
        val r = wheelDiscRadius(i==0)*scale*growth*reach
        // Every link waits for the ones after it to fold in.
        val left = if (released && last != null) ((reach-(i/3-1f)/links)*links).coerceIn(0f,1f) else 1f
        val at = if (last == null || left == 1f) target else {
            // Close the subpixel gap while the last outline fades into its parent.
            val fade = minOf(1f,r/2f)
            last+(target-Offset(xy[i-3],xy[i-2]))*(left*fade*fade*fade*fade)
        }
        // A rewound disc is its parent's disc.
        if (left > 0f) path.circlePath(at,r)
        if (last != null) {
            val strand = if (released) maxOf(cap*reach,minOf(cap,radius,r)) else cap
            // The neck fills over the first frames of the retraction.
            val held = if (released) ((reach-.815f)/.235f).coerceIn(0f,1f) else -1f
            path.strand(outlines,last,radius,at,r,strand,((at-last).getDistance()-spacing)/range,left,held)
        }
        radius = r
        prev = at
    }
    path.joinPath(outlines,gooBall*cap)
    return path.data.toString()
}
