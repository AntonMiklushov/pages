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
@JsExport
fun drawTrail(xy: FloatArray, spacing: Float, diameter: Float, scale: Float, reach: Float): String {
    val path = Path()
    val cap = fingerCapRadius*scale
    val range = maxOf(1f,diameter-spacing)
    outlines.shapes = 0
    var prev: Offset? = null
    var radius = 0f
    // Each triple contains a glyph position and its growth, or a negative finger cap.
    for (i in xy.indices step 3) {
        val target = Offset(xy[i],xy[i+1])
        val growth = xy[i+2]
        val last = prev
        val at = if (last == null || reach == 1f) target else if (growth < 0f)
            last + (target-last)*reach else last + (target-Offset(xy[i-3],xy[i-2]))*reach
        val stretch = if (last == null) 0f else ((at-last).getDistance()-spacing)/range
        if (growth < 0f && last != null) {
            val r = -growth*cap*reach
            if ((at-last).getDistance()+r>radius) path.tailShape(outlines,last,radius,at,r,stretch)
        } else {
            val r = wheelDiscRadius(i==0)*scale*growth*reach
            path.circlePath(at,r)
            if (last != null) path.strand(outlines,last,radius,at,r,cap*reach,stretch,reach)
            radius = r
            prev = at
        }
    }
    path.joinPath(outlines,gooBall*cap)
    return path.data.toString()
}
