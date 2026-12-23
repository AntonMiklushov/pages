// Browser adapters for the Wordwisp engine (GPL-3.0).
@file:OptIn(ExperimentalJsExport::class)
package com.miklushov.wordwisp.engine

internal fun unsignedMod(a: Long, b: Long) = (a.toULong() % b.toULong()).toLong()

internal class DataInputStream(private val bytes: ByteArray) {
    private var pos = 0
    fun available() = bytes.size - pos
    fun readByte() = bytes[pos++]
    fun readUnsignedByte() = readByte().toInt() and 255
    fun read() = if (available() == 0) -1 else readUnsignedByte()
    fun readUnsignedShort() = (readUnsignedByte() shl 8) or readUnsignedByte()
    fun readInt() = (readUnsignedShort() shl 16) or readUnsignedShort()
    fun readFully(target: ByteArray) {
        bytes.copyInto(target, 0, pos, pos + target.size)
        pos += target.size
    }
}

@JsExport
class BrowserEngine(lexicon: ByteArray, certified: ByteArray) {
    private val engine = Engine(lexicon, certified)
    private lateinit var level: Level

    fun daily(day: Int, tier: Int): dynamic {
        level = engine.daily(Tier.entries[tier], day)
        val board = js("({})")
        board.wheel = level.wheel
        board.words = level.words.map {
            val entry = js("({})")
            entry.word = it.word
            entry.r = it.r
            entry.c = it.c
            entry.dir = it.dir
            entry
        }.toTypedArray()
        return board
    }

    fun classify(word: String, found: Array<String>): String =
        when (val trace = engine.classify(level, word, found.toSet())) {
            is Trace.Grid -> if (level.words[trace.index].word in found) "found" else "grid"
            Trace.Found -> "found"
            Trace.Bonus -> "bonus"
            Trace.None -> "none"
        }
}
internal fun Array<String>.binarySearch(word: String) = asList().binarySearch(word)
internal fun IntArray.binarySearch(element: Int) = asList().binarySearch(element)
