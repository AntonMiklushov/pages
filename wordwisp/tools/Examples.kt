// Compile against the Wordwisp 0.7.2 JVM engine and redirect stdout to assets/examples.js.
// These are choreography inputs for the mode previews only. No player saves or today's answers.
import com.miklushov.wordwisp.engine.*
import java.io.File

private fun board(wheel: String, words: List<Placed>): String {
    val moves = words.joinToString(",") { "[\"${it.word}\",${it.r},${it.c},${it.dir}]" }
    return "{wheel:\"$wheel\",words:[$moves]}"
}
private fun Level.example() = board(wheel, words)

private fun custom(engine: Engine, tier: Tier): Level {
    val width = 4 + tier.ordinal
    val shape = buildSet {
        for (c in 0 until width) add(Cell(2,c))
        val arms = listOf(listOf(1), listOf(0,4), listOf(0,2,5), listOf(0,3,6))[tier.ordinal]
        for (c in arms) {
            val rows = if (c == 0) 0..3 else if (c == 4) 1..4 else 1..3
            for (r in rows) add(Cell(r,c))
        }
    }
    check(engine.shapeErrors(shape).isEmpty())
    for (seed in 10..29) {
        val result = engine.custom(shape, seed)
        if (result is CustomResult.Filled) return result.level
    }
    error("Unfillable shape for ${engine.language} $tier")
}
private fun bloom(engine: Engine, tier: Tier, openings: MutableSet<String>): List<BloomStage> {
    for (seed in (23L + tier.ordinal * 17)..140L) {
        val first = engine.bloomStart(seed, tier)
        val opening = first.words.first().word
        if (opening in openings) continue
        val next = engine.bloomNext(seed, first, tier)
        val last = engine.bloomNext(seed, next, tier)
        if (next.kind == BloomKind.GROW && last.kind == BloomKind.GROW) {
            openings.add(opening)
            return listOf(first,next,last)
        }
    }
    error("No growing example")
}

fun main() {
    println("// Generated with tools/Examples.kt for non-interactive playback only. GPL-3.0")
    println("WW.examples={")
    for (lang in listOf("ru","en")) {
        fun data(name: String) = File("wordwisp/assets/daily/$lang-$name.bin").readBytes()
        val engine = Engine(data("lexicon"),data("certified"))
        println("  $lang:[")
        val openings = mutableSetOf<String>()
        for (tier in Tier.entries) {
            val ladder = (0..1).map { engine.endless(tier,it,123L).example() }
            val stages = bloom(engine,tier,openings).map { board(it.wheel,it.words) }
            println("    {daily:[${engine.daily(tier,5).example()}],")
            println("     endless:$ladder,")
            println("     bloom:$stages,")
            println("     custom:[${custom(engine,tier).example()}]},")
        }
        println("  ],")
    }
    println("};")
}
