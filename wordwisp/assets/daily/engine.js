// Wordwisp v0.7.4 · Kotlin/JS · GPL-3.0 · see NOTICES.txt and ../../tools/build-engine.py
//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
if (typeof String.prototype.endsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
    var subjectString = this.toString();
    if (position === undefined || position > subjectString.length) {
      position = subjectString.length;
    }
    position -= searchString.length;
    var lastIndex = subjectString.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  }});
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis.engine = factory(typeof engine === 'undefined' ? {} : engine);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(IrLinkageError, 'IrLinkageError', VOID, Error_0);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, Collection]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, Collection, KtSet]);
  initMetadataForCompanion(Companion_2);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, Collection, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection, AbstractMutableCollection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, KtSet, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, Collection, KtSet]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.v5(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, Collection, KtSet]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForInterface(KProperty1, 'KProperty1');
  initMetadataForClass(CharacterCodingException, 'CharacterCodingException', CharacterCodingException_init_$Create$, Exception);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
  initMetadataForClass(AbstractMap$values$1$iterator$1);
  initMetadataForCompanion(Companion_6);
  initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
  initMetadataForCompanion(Companion_7);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(IndexedValue, 'IndexedValue');
  initMetadataForClass(IndexingIterable, 'IndexingIterable');
  initMetadataForClass(IndexingIterator, 'IndexingIterator');
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(CharIterator, 'CharIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(CharProgression, 'CharProgression');
  initMetadataForClass(CharRange, 'CharRange', VOID, CharProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForClass(CharProgressionIterator, 'CharProgressionIterator', VOID, CharIterator);
  initMetadataForCompanion(Companion_10);
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(iterator$1, VOID, VOID, CharIterator);
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(BrowserEngine, 'BrowserEngine');
  initMetadataForClass(DataInputStream, 'DataInputStream');
  initMetadataForClass(Tier, 'Tier', VOID, Enum);
  initMetadataForClass(Cell, 'Cell');
  initMetadataForClass(Placed, 'Placed');
  initMetadataForClass(Level, 'Level');
  initMetadataForClass(Grid, 'Grid');
  initMetadataForObject(Bonus, 'Bonus');
  initMetadataForObject(Found, 'Found');
  initMetadataForObject(None, 'None');
  initMetadataForClass(Engine, 'Engine');
  initMetadataForClass(CertifiedTier, 'CertifiedTier');
  initMetadataForClass(BonusForms, 'BonusForms');
  initMetadataForClass(YoSpellings, 'YoSpellings');
  initMetadataForClass(Rules, 'Rules');
  initMetadataForClass(Ops, 'Ops', Ops);
  initMetadataForClass(Candidate, 'Candidate');
  initMetadataForClass(Placement, 'Placement');
  initMetadataForClass(Box, 'Box');
  initMetadataForClass(State, 'State');
  initMetadataForClass(Fit, 'Fit');
  initMetadataForClass(Metrics, 'Metrics');
  initMetadataForClass(Alphabet, 'Alphabet', VOID, Enum);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Lexicon, 'Lexicon');
  initMetadataForClass(Rng, 'Rng');
  initMetadataForClass(Preference, 'Preference');
  initMetadataForClass(Move, 'Move');
  initMetadataForClass(Child, 'Child');
  initMetadataForClass(LayoutKey, 'LayoutKey', VOID, VOID, [Comparable]);
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(search$$inlined$groupingBy$1);
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwIrLinkageError(message) {
    throw new IrLinkageError(message);
  }
  function IrLinkageError(message) {
    Error_init_$Init$_0(message, this);
    captureStack(this, IrLinkageError);
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function contains(_this__u8e3s4, element) {
    return indexOf(_this__u8e3s4, element) >= 0;
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
  }
  function toSet_0(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.f(item);
    }
    return destination;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.f(item);
    }
    return destination;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.h();
    $l$loop: while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function reversed(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k() <= 1;
    } else {
      tmp = false;
    }
    if (tmp)
      return toList(_this__u8e3s4);
    var list = toMutableList(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function first(_this__u8e3s4) {
    if (_this__u8e3s4.l())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.m(0);
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.l() ? null : _this__u8e3s4.m(0);
  }
  function toIntArray(_this__u8e3s4) {
    var result = new Int32Array(_this__u8e3s4.k());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function toSet_1(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_1(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.k())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_1(_this__u8e3s4, LinkedHashSet_init_$Create$()));
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + elements.k() | 0);
      result.q(_this__u8e3s4);
      result.q(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.k())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first_0(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.h();
    $l$loop: while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      list.f(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.k() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.k() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last(_this__u8e3s4));
      list = ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last_0 = _this__u8e3s4.k();
          if (inductionVariable < last_0)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.f(_this__u8e3s4.m(index));
            }
             while (inductionVariable < last_0);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.r(n);
          while (_iterator__ex2g4s.i()) {
            var item = _iterator__ex2g4s.j();
            list.f(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.h();
    while (_iterator__ex2g4s_0.i()) {
      var item_0 = _iterator__ex2g4s_0.j();
      if (count >= n)
        list.f(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
  }
  function toMutableList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection_1(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toCollection_1(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      destination.f(item);
    }
    return destination;
  }
  function first_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.h();
      if (!iterator.i())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.j();
    }
  }
  function last(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.h();
      if (!iterator.i())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last = iterator.j();
      while (iterator.i())
        last = iterator.j();
      return last;
    }
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function last_0(_this__u8e3s4) {
    if (_this__u8e3s4.l())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.m(get_lastIndex_1(_this__u8e3s4));
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_8().s_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function withIndex(_this__u8e3s4) {
    return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
  }
  function firstOrNull_0(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0) {
      tmp = null;
    } else {
      tmp = charSequenceGet(_this__u8e3s4, 0);
    }
    return tmp;
  }
  function last_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
    return charSequenceGet(_this__u8e3s4, get_lastIndex_2(_this__u8e3s4));
  }
  function drop_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring_0(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
  }
  function dropLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return take_0(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.length - n | 0, 0));
  }
  function take_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring(_this__u8e3s4, 0, coerceAtMost(n, _this__u8e3s4.length));
  }
  function withIndex$lambda($this_withIndex) {
    return function () {
      return iterator($this_withIndex);
    };
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.t_1, other instanceof Char ? other.t_1 : THROW_CCE());
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__rangeTo_impl_tkncvp($this, other) {
    return new CharRange($this, other);
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.t_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.u_1 = _Char___init__impl__6a9atx(0);
    this.v_1 = _Char___init__impl__6a9atx(65535);
    this.w_1 = _Char___init__impl__6a9atx(55296);
    this.x_1 = _Char___init__impl__6a9atx(56319);
    this.y_1 = _Char___init__impl__6a9atx(56320);
    this.z_1 = _Char___init__impl__6a9atx(57343);
    this.a1_1 = _Char___init__impl__6a9atx(55296);
    this.b1_1 = _Char___init__impl__6a9atx(57343);
    this.c1_1 = 2;
    this.d1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.t_1 = value;
  }
  protoOf(Char).e1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.t_1, other);
  };
  protoOf(Char).c = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.t_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.t_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.t_1);
  };
  function KtList() {
  }
  function Collection() {
  }
  function KtSet() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.o1_1 = name;
    this.p1_1 = ordinal;
  }
  protoOf(Enum).q1 = function (other) {
    return compareTo(this.p1_1, other.p1_1);
  };
  protoOf(Enum).c = function (other) {
    return this.q1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.o1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.r1_1 = new Long(0, -2147483648);
    this.s1_1 = new Long(-1, 2147483647);
    this.t1_1 = 8;
    this.u1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.v1_1 = low;
    this.w1_1 = high;
  }
  protoOf(Long).x1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).c = function (other) {
    return this.x1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function FunctionAdapter() {
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function charArray(size) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(size);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function longArray(size) {
    var tmp0 = 'LongArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), new Long(0, 0));
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function longArrayOf(arr) {
    var tmp0 = 'LongArray';
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'withType' call
    var array = arr.slice();
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.w1_1 & 65535;
    var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.v1_1 & 65535;
    var b48 = other.w1_1 >>> 16 | 0;
    var b32 = other.w1_1 & 65535;
    var b16 = other.v1_1 >>> 16 | 0;
    var b00 = other.v1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.w1_1 & 65535;
    var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.v1_1 & 65535;
    var b48 = other.w1_1 >>> 16 | 0;
    var b32 = other.w1_1 & 65535;
    var b16 = other.v1_1 >>> 16 | 0;
    var b00 = other.v1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 << numBits_0, _this__u8e3s4.w1_1 << numBits_0 | (_this__u8e3s4.v1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.v1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 >>> numBits_0 | 0 | _this__u8e3s4.w1_1 << (32 - numBits_0 | 0), _this__u8e3s4.w1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.w1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.w1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 >>> numBits_0 | 0 | _this__u8e3s4.w1_1 << (32 - numBits_0 | 0), _this__u8e3s4.w1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.w1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.w1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function bitwiseAnd(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.v1_1 & other.v1_1, _this__u8e3s4.w1_1 & other.w1_1);
  }
  function bitwiseOr(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.v1_1 | other.v1_1, _this__u8e3s4.w1_1 | other.w1_1);
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.v1_1 ^ other.v1_1, _this__u8e3s4.w1_1 ^ other.w1_1);
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.v1_1, ~_this__u8e3s4.w1_1);
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.v1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 === other.w1_1 && _this__u8e3s4.v1_1 === other.v1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.v1_1 ^ l.w1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 === 0 && _this__u8e3s4.v1_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.v1_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.v1_1 >= 0 ? _this__u8e3s4.v1_1 : 4.294967296E9 + _this__u8e3s4.v1_1;
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.c(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    linkageError = linkageError === VOID ? null : linkageError;
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    if (!(linkageError == null)) {
      throwLinkageErrorInCallableName(getter, linkageError);
    } else {
      getter.callableName = name;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), getInterfaceMaskFor(getter, superType));
  }
  function throwLinkageErrorInCallableName(function_0, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    defineProp(function_0, 'callableName', throwLinkageErrorInCallableName$lambda(linkageError), VOID, true);
  }
  function getPropertyRefClass(obj, metadata, imask) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    obj.$imask$ = imask;
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function getInterfaceMaskFor(obj, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = [superType];
      tmp = implement(tmp$ret$2);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function throwLinkageErrorInCallableName$lambda($linkageError) {
    return function () {
      throwIrLinkageError($linkageError);
    };
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function sort(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = primitiveCompareTo$ref();
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function sort_0(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      // Inline function 'kotlin.collections.sort' call
      // Inline function 'kotlin.js.nativeSort' call
      var comparison = sort$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.sort(comparison);
    }
  }
  function contentHashCode(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function primitiveCompareTo$ref() {
    var l = function (p0, p1) {
      return primitiveCompareTo(p0, p1);
    };
    l.callableName = 'primitiveCompareTo';
    return l;
  }
  function sort$lambda(a, b) {
    return a.x1(b);
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.k() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_1(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.m(index);
        _this__u8e3s4.z1(index, _this__u8e3s4.m(reverseIndex));
        _this__u8e3s4.z1(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function Comparator() {
  }
  function eachCount(_this__u8e3s4) {
    // Inline function 'kotlin.collections.fold' call
    // Inline function 'kotlin.collections.aggregate' call
    // Inline function 'kotlin.collections.mutableMapOf' call
    // Inline function 'kotlin.collections.aggregateTo' call
    var destination = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = _this__u8e3s4.a2();
    while (_iterator__ex2g4s.i()) {
      var e = _iterator__ex2g4s.j();
      var key = _this__u8e3s4.b2(e);
      var accumulator = destination.l1(key);
      var tmp;
      if (accumulator == null && !destination.j1(key)) {
        tmp = 0;
      } else {
        tmp = (accumulator == null ? true : !(accumulator == null)) ? accumulator : THROW_CCE();
      }
      // Inline function 'kotlin.collections.set' call
      var value = tmp + 1 | 0;
      destination.c2(key, value);
    }
    return destination;
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function ulongCompare(v1, v2) {
    return bitwiseXor(v1, new Long(0, -2147483648)).x1(bitwiseXor(v2, new Long(0, -2147483648)));
  }
  function ulongRemainder(v1, v2) {
    // Inline function 'kotlin.ULong.toLong' call
    var dividend = _ULong___get_data__impl__fggpzb(v1);
    // Inline function 'kotlin.ULong.toLong' call
    var divisor = _ULong___get_data__impl__fggpzb(v2);
    if (compare(divisor, new Long(0, 0)) < 0) {
      var tmp;
      // Inline function 'kotlin.ULong.compareTo' call
      if (ulongCompare(_ULong___get_data__impl__fggpzb(v1), _ULong___get_data__impl__fggpzb(v2)) < 0) {
        tmp = v1;
      } else {
        // Inline function 'kotlin.ULong.minus' call
        tmp = _ULong___init__impl__c78o9k(subtract(_ULong___get_data__impl__fggpzb(v1), _ULong___get_data__impl__fggpzb(v2)));
      }
      return tmp;
    }
    if (compare(dividend, new Long(0, 0)) >= 0) {
      return _ULong___init__impl__c78o9k(modulo(dividend, divisor));
    }
    var quotient = shiftLeft(divide(shiftRightUnsigned(dividend, 1), divisor), 1);
    var rem = subtract(dividend, multiply(quotient, divisor));
    var tmp_0;
    var tmp0 = _ULong___init__impl__c78o9k(rem);
    // Inline function 'kotlin.ULong.compareTo' call
    var other = _ULong___init__impl__c78o9k(divisor);
    if (ulongCompare(_ULong___get_data__impl__fggpzb(tmp0), _ULong___get_data__impl__fggpzb(other)) >= 0) {
      tmp_0 = divisor;
    } else {
      tmp_0 = new Long(0, 0);
    }
    return _ULong___init__impl__c78o9k(subtract(rem, tmp_0));
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [element];
    return new ArrayList(tmp$ret$2);
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function collectionsSort(list, comparator) {
    if (list.k() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.z1(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_5.e2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_5.e2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).q = function (elements) {
    this.f2();
    var modified = false;
    var _iterator__ex2g4s = elements.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      if (this.f(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).f2 = function () {
  };
  function IteratorImpl($outer) {
    this.i2_1 = $outer;
    this.g2_1 = 0;
    this.h2_1 = -1;
  }
  protoOf(IteratorImpl).i = function () {
    return this.g2_1 < this.i2_1.k();
  };
  protoOf(IteratorImpl).j = function () {
    if (!this.i())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.g2_1;
    this.g2_1 = _unary__edvuaz + 1 | 0;
    tmp.h2_1 = _unary__edvuaz;
    return this.i2_1.m(this.h2_1);
  };
  function ListIteratorImpl($outer, index) {
    this.m2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_5.n2(index, this.m2_1.k());
    this.g2_1 = index;
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.o2_1 = 0;
  }
  protoOf(AbstractMutableList).f = function (element) {
    this.f2();
    this.p2(this.k(), element);
    return true;
  };
  protoOf(AbstractMutableList).h = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).f1 = function (element) {
    return this.q2(element) >= 0;
  };
  protoOf(AbstractMutableList).q2 = function (element) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (equals(item, element)) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    return tmp$ret$1;
  };
  protoOf(AbstractMutableList).r = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.r2(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_5.s2(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.v2_1 = null;
    this.w2_1 = null;
  }
  protoOf(AbstractMutableMap).x2 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).m1 = function () {
    var tmp0_elvis_lhs = this.w2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.x2();
      this.w2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).f2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_7.b3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_7.c3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.p_1 = true;
    tmp.d3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.k();
    // Inline function 'kotlin.js.asDynamic' call
    $this.o_1.length = $this.k() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.e3(index, $this.k());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.n2(index, $this.k());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.o_1 = array;
    this.p_1 = false;
  }
  protoOf(ArrayList).f3 = function () {
    this.f2();
    this.p_1 = true;
    return this.k() > 0 ? this : Companion_getInstance_2().d3_1;
  };
  protoOf(ArrayList).k = function () {
    return this.o_1.length;
  };
  protoOf(ArrayList).m = function (index) {
    var tmp = this.o_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).z1 = function (index, element) {
    this.f2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.o_1[index];
    this.o_1[index] = element;
    var tmp = this_0;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).f = function (element) {
    this.f2();
    // Inline function 'kotlin.js.asDynamic' call
    this.o_1.push(element);
    this.o2_1 = this.o2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).p2 = function (index, element) {
    this.f2();
    // Inline function 'kotlin.js.asDynamic' call
    this.o_1.splice(insertionRangeCheck(this, index), 0, element);
    this.o2_1 = this.o2_1 + 1 | 0;
  };
  protoOf(ArrayList).q = function (elements) {
    this.f2();
    if (elements.l())
      return false;
    var offset = increaseLength(this, elements.k());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.o_1[offset + index_0 | 0] = item;
    }
    this.o2_1 = this.o2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).q2 = function (element) {
    return indexOf(this.o_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.o_1);
  };
  protoOf(ArrayList).g3 = function () {
    return [].slice.call(this.o_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.g3();
  };
  protoOf(ArrayList).f2 = function () {
    if (this.p_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex_0(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.l3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).j1 = function (key) {
    return this.l3_1.n3(key);
  };
  protoOf(HashMap).k1 = function (value) {
    return this.l3_1.k1(value);
  };
  protoOf(HashMap).x2 = function () {
    return new HashMapValues(this.l3_1);
  };
  protoOf(HashMap).n1 = function () {
    var tmp0_elvis_lhs = this.m3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.l3_1);
      this.m3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).l1 = function (key) {
    return this.l3_1.l1(key);
  };
  protoOf(HashMap).c2 = function (key, value) {
    return this.l3_1.c2(key, value);
  };
  protoOf(HashMap).k = function () {
    return this.l3_1.k();
  };
  function HashMap() {
    this.m3_1 = null;
  }
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.o3_1 = backing;
  }
  protoOf(HashMapValues).k = function () {
    return this.o3_1.k();
  };
  protoOf(HashMapValues).l = function () {
    return this.o3_1.k() === 0;
  };
  protoOf(HashMapValues).p3 = function (element) {
    return this.o3_1.k1(element);
  };
  protoOf(HashMapValues).f1 = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.p3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValues).q3 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).f = function (element) {
    return this.q3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValues).r3 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).q = function (elements) {
    return this.r3(elements);
  };
  protoOf(HashMapValues).h = function () {
    return this.o3_1.s3();
  };
  protoOf(HashMapValues).f2 = function () {
    return this.o3_1.t3();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).h = function () {
    return this.v3_1.w3();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.v3_1 = backing;
  }
  protoOf(HashMapEntrySetBase).k = function () {
    return this.v3_1.k();
  };
  protoOf(HashMapEntrySetBase).l = function () {
    return this.v3_1.k() === 0;
  };
  protoOf(HashMapEntrySetBase).x3 = function (element) {
    return this.v3_1.z3(element);
  };
  protoOf(HashMapEntrySetBase).f1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.x3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).y3 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).f = function (element) {
    return this.y3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).q = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).g1 = function (elements) {
    return this.v3_1.a4(elements);
  };
  protoOf(HashMapEntrySetBase).f2 = function () {
    return this.v3_1.t3();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.b4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).i = function () {
    return this.b4_1.i();
  };
  protoOf(HashMapValuesDefault$iterator$1).j = function () {
    return this.b4_1.j().i1();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.c4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).q3 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).f = function (element) {
    return this.q3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValuesDefault).p3 = function (element) {
    return this.c4_1.k1(element);
  };
  protoOf(HashMapValuesDefault).f1 = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.p3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValuesDefault).h = function () {
    var entryIterator = this.c4_1.n1().h();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).k = function () {
    return this.c4_1.k();
  };
  protoOf(HashMapValuesDefault).f2 = function () {
    return this.c4_1.f2();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.d4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).f = function (element) {
    return this.d4_1.c2(element, true) == null;
  };
  protoOf(HashSet).f1 = function (element) {
    return this.d4_1.n3(element);
  };
  protoOf(HashSet).l = function () {
    return this.d4_1.k() === 0;
  };
  protoOf(HashSet).h = function () {
    return this.d4_1.e4();
  };
  protoOf(HashSet).k = function () {
    return this.d4_1.k();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.p4_1.m4_1 === $this.r4_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.f4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.i4_1.length;
  }
  function registerModification($this) {
    $this.m4_1 = $this.m4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.k4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.k4_1 | 0;
    var gaps = $this.k4_1 - $this.k() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_5.s4(_get_capacity__a9k9f3($this), minCapacity);
      $this.f4_1 = copyOfUninitializedElements($this.f4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.g4_1;
      tmp.g4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.h4_1 = copyOf($this.h4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.g4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.g4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.l4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.g4_1;
    while (i < $this.k4_1) {
      var hash = $this.h4_1[i];
      if (hash >= 0) {
        $this.f4_1[j] = $this.f4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.h4_1[j] = hash;
          $this.i4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.f4_1, j, $this.k4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.k4_1);
    }
    $this.k4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.k4_1 > $this.n4_1) {
      compact($this, false);
    }
    $this.i4_1 = new Int32Array(newHashSize);
    $this.l4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.k4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.f4_1[i]);
    var probesLeft = $this.j4_1;
    while (true) {
      var index = $this.i4_1[hash_0];
      if (index === 0) {
        $this.i4_1[hash_0] = i + 1 | 0;
        $this.h4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.j4_1;
    while (true) {
      var index = $this.i4_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.f4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.k4_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.h4_1[i] >= 0 && equals(ensureNotNull($this.g4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.t3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.j4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.i4_1[hash_0];
        if (index <= 0) {
          if ($this.k4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.k4_1;
          $this.k4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.f4_1[putIndex] = key;
          $this.h4_1[putIndex] = hash_0;
          $this.i4_1[hash_0] = putIndex + 1 | 0;
          $this.n4_1 = $this.n4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.j4_1)
            $this.j4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.f4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.n4_1 === other.k() && $this.a4(other.n1());
  }
  function Companion_3() {
    this.t4_1 = -1640531527;
    this.u4_1 = 8;
    this.v4_1 = 2;
    this.w4_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.x4_1 = map;
    this.y4_1 = 0;
    this.z4_1 = -1;
    this.a5_1 = this.x4_1.m4_1;
    this.b5();
  }
  protoOf(Itr).b5 = function () {
    while (this.y4_1 < this.x4_1.k4_1 && this.x4_1.h4_1[this.y4_1] < 0) {
      this.y4_1 = this.y4_1 + 1 | 0;
    }
  };
  protoOf(Itr).i = function () {
    return this.y4_1 < this.x4_1.k4_1;
  };
  protoOf(Itr).c5 = function () {
    if (!(this.x4_1.m4_1 === this.a5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).j = function () {
    this.c5();
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var result = this.x4_1.f4_1[this.z4_1];
    this.b5();
    return result;
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).j = function () {
    this.c5();
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var result = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    this.b5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).j = function () {
    this.c5();
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var result = new EntryRef(this.x4_1, this.z4_1);
    this.b5();
    return result;
  };
  protoOf(EntriesItr).p5 = function () {
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.x4_1.f4_1[this.z4_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.b5();
    return result;
  };
  protoOf(EntriesItr).q5 = function (sb) {
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var key = this.x4_1.f4_1[this.z4_1];
    if (equals(key, this.x4_1))
      sb.t5('(this Map)');
    else
      sb.s5(key);
    sb.u5(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    if (equals(value, this.x4_1))
      sb.t5('(this Map)');
    else
      sb.s5(value);
    this.b5();
  };
  function EntryRef(map, index) {
    this.p4_1 = map;
    this.q4_1 = index;
    this.r4_1 = this.p4_1.m4_1;
  }
  protoOf(EntryRef).h1 = function () {
    checkForComodification(this);
    return this.p4_1.f4_1[this.q4_1];
  };
  protoOf(EntryRef).i1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.p4_1.g4_1)[this.q4_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.h1(), this.h1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.i1(), this.i1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.h1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.i1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.h1()) + '=' + toString_0(this.i1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.f4_1 = keysArray;
    this.g4_1 = valuesArray;
    this.h4_1 = presenceArray;
    this.i4_1 = hashArray;
    this.j4_1 = maxProbeDistance;
    this.k4_1 = length;
    this.l4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.m4_1 = 0;
    this.n4_1 = 0;
    this.o4_1 = false;
  }
  protoOf(InternalHashMap).k = function () {
    return this.n4_1;
  };
  protoOf(InternalHashMap).k1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).l1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.g4_1)[index];
  };
  protoOf(InternalHashMap).n3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).c2 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.w3();
    while (it.i()) {
      result = result + it.p5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.n4_1, 3) | 0);
    sb.t5('{');
    var i = 0;
    var it = this.w3();
    while (it.i()) {
      if (i > 0) {
        sb.t5(', ');
      }
      it.q5(sb);
      i = i + 1 | 0;
    }
    sb.t5('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).t3 = function () {
    if (this.o4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).z3 = function (entry) {
    var index = findKey(this, entry.h1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.g4_1)[index], entry.i1());
  };
  protoOf(InternalHashMap).v5 = function (entry) {
    return this.z3(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).e4 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).s3 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).w3 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).f2 = function () {
    return this.l3_1.t3();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).f2 = function () {
    return this.d4_1.t3();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function KProperty1() {
  }
  function CharacterCodingException_init_$Init$($this) {
    CharacterCodingException.call($this, null);
    return $this;
  }
  function CharacterCodingException_init_$Create$() {
    var tmp = CharacterCodingException_init_$Init$(objectCreate(protoOf(CharacterCodingException)));
    captureStack(tmp, CharacterCodingException_init_$Create$);
    return tmp;
  }
  function CharacterCodingException(message) {
    Exception_init_$Init$_0(message, this);
    captureStack(this, CharacterCodingException);
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.r5_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.r5_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.r5_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).u5 = function (value) {
    this.r5_1 = this.r5_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).g = function (value) {
    this.r5_1 = this.r5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).d6 = function (value, startIndex, endIndex) {
    return this.e6(value == null ? 'null' : value, startIndex, endIndex);
  };
  protoOf(StringBuilder).s5 = function (value) {
    this.r5_1 = this.r5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).t5 = function (value) {
    var tmp = this;
    var tmp_0 = this.r5_1;
    tmp.r5_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.r5_1;
  };
  protoOf(StringBuilder).e6 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    Companion_instance_5.f6(startIndex, endIndex, stringCsq.length);
    this.r5_1 = this.r5_1 + substring(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function Companion_4() {
    Companion_instance_4 = this;
    this.g6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.h6_1 = new RegExp('[\\\\$]', 'g');
    this.i6_1 = new RegExp('\\$', 'g');
  }
  protoOf(Companion_4).j6 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.g6_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '\\$&');
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$3 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$3, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$7 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$7, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function concatToString(_this__u8e3s4) {
    _init_properties_stringJs_kt__bg7zye();
    var result = '';
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var char = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      result = result + toString(char);
    }
    return result;
  }
  function concatToString_0(_this__u8e3s4, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.length : endIndex;
    _init_properties_stringJs_kt__bg7zye();
    Companion_instance_5.f6(startIndex, endIndex, _this__u8e3s4.length);
    var result = '';
    var inductionVariable = startIndex;
    if (inductionVariable < endIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = result + toString(_this__u8e3s4[index]);
      }
       while (inductionVariable < endIndex);
    return result;
  }
  function decodeToString(_this__u8e3s4) {
    _init_properties_stringJs_kt__bg7zye();
    return decodeUtf8(_this__u8e3s4, 0, _this__u8e3s4.length, false);
  }
  function toCharArray(_this__u8e3s4) {
    _init_properties_stringJs_kt__bg7zye();
    var tmp = 0;
    var tmp_0 = _this__u8e3s4.length;
    var tmp_1 = charArray(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = charCodeAt(_this__u8e3s4, tmp_2);
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.k6_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).l6 = function (a, b) {
    return this.k6_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).y1 = function () {
    return this.k6_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function replace(_this__u8e3s4, oldChar, newChar, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Companion_getInstance_4().j6(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = toString(newChar);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function endsWith(_this__u8e3s4, suffix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeEndsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.endsWith(suffix);
    } else
      return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
  }
  var REPLACEMENT_BYTE_SEQUENCE;
  function decodeUtf8(bytes, startIndex, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(startIndex >= 0 && endIndex <= bytes.length && startIndex <= endIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var byteIndex = startIndex;
    var stringBuilder = StringBuilder_init_$Create$_0();
    while (byteIndex < endIndex) {
      var _unary__edvuaz = byteIndex;
      byteIndex = _unary__edvuaz + 1 | 0;
      var byte = bytes[_unary__edvuaz];
      if (byte >= 0)
        stringBuilder.u5(numberToChar(byte));
      else if (byte >> 5 === -2) {
        var code = codePointFrom2(bytes, byte, byteIndex, endIndex, throwOnMalformed);
        if (code <= 0) {
          stringBuilder.u5(_Char___init__impl__6a9atx(65533));
          byteIndex = byteIndex + (-code | 0) | 0;
        } else {
          stringBuilder.u5(numberToChar(code));
          byteIndex = byteIndex + 1 | 0;
        }
      } else if (byte >> 4 === -2) {
        var code_0 = codePointFrom3(bytes, byte, byteIndex, endIndex, throwOnMalformed);
        if (code_0 <= 0) {
          stringBuilder.u5(_Char___init__impl__6a9atx(65533));
          byteIndex = byteIndex + (-code_0 | 0) | 0;
        } else {
          stringBuilder.u5(numberToChar(code_0));
          byteIndex = byteIndex + 2 | 0;
        }
      } else if (byte >> 3 === -2) {
        var code_1 = codePointFrom4(bytes, byte, byteIndex, endIndex, throwOnMalformed);
        if (code_1 <= 0) {
          stringBuilder.u5(_Char___init__impl__6a9atx(65533));
          byteIndex = byteIndex + (-code_1 | 0) | 0;
        } else {
          var high = (code_1 - 65536 | 0) >> 10 | 55296;
          var low = code_1 & 1023 | 56320;
          stringBuilder.u5(numberToChar(high));
          stringBuilder.u5(numberToChar(low));
          byteIndex = byteIndex + 3 | 0;
        }
      } else {
        malformed(0, byteIndex, throwOnMalformed);
        stringBuilder.u5(_Char___init__impl__6a9atx(65533));
      }
    }
    return stringBuilder.toString();
  }
  function codePointFrom2(bytes, byte1, index, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if ((byte1 & 30) === 0 || index >= endIndex) {
      return malformed(0, index, throwOnMalformed);
    }
    var byte2 = bytes[index];
    if (!((byte2 & 192) === 128)) {
      return malformed(0, index, throwOnMalformed);
    }
    return byte1 << 6 ^ byte2 ^ 3968;
  }
  function codePointFrom3(bytes, byte1, index, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if (index >= endIndex) {
      return malformed(0, index, throwOnMalformed);
    }
    var byte2 = bytes[index];
    if ((byte1 & 15) === 0) {
      if (!((byte2 & 224) === 160)) {
        return malformed(0, index, throwOnMalformed);
      }
    } else if ((byte1 & 15) === 13) {
      if (!((byte2 & 224) === 128)) {
        return malformed(0, index, throwOnMalformed);
      }
    } else if (!((byte2 & 192) === 128)) {
      return malformed(0, index, throwOnMalformed);
    }
    if ((index + 1 | 0) === endIndex) {
      return malformed(1, index, throwOnMalformed);
    }
    var byte3 = bytes[index + 1 | 0];
    if (!((byte3 & 192) === 128)) {
      return malformed(1, index, throwOnMalformed);
    }
    return byte1 << 12 ^ byte2 << 6 ^ byte3 ^ -123008;
  }
  function codePointFrom4(bytes, byte1, index, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if (index >= endIndex) {
      return malformed(0, index, throwOnMalformed);
    }
    var byte2 = bytes[index];
    if ((byte1 & 15) === 0) {
      if ((byte2 & 240) <= 128) {
        return malformed(0, index, throwOnMalformed);
      }
    } else if ((byte1 & 15) === 4) {
      if (!((byte2 & 240) === 128)) {
        return malformed(0, index, throwOnMalformed);
      }
    } else if ((byte1 & 15) > 4) {
      return malformed(0, index, throwOnMalformed);
    }
    if (!((byte2 & 192) === 128)) {
      return malformed(0, index, throwOnMalformed);
    }
    if ((index + 1 | 0) === endIndex) {
      return malformed(1, index, throwOnMalformed);
    }
    var byte3 = bytes[index + 1 | 0];
    if (!((byte3 & 192) === 128)) {
      return malformed(1, index, throwOnMalformed);
    }
    if ((index + 2 | 0) === endIndex) {
      return malformed(2, index, throwOnMalformed);
    }
    var byte4 = bytes[index + 2 | 0];
    if (!((byte4 & 192) === 128)) {
      return malformed(2, index, throwOnMalformed);
    }
    return byte1 << 18 ^ byte2 << 12 ^ byte3 << 6 ^ byte4 ^ 3678080;
  }
  function malformed(size, index, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if (throwOnMalformed)
      throw new CharacterCodingException('Malformed sequence starting at ' + (index - 1 | 0));
    return -size | 0;
  }
  var properties_initialized_utf8Encoding_kt_eee1vq;
  function _init_properties_utf8Encoding_kt__9thjs4() {
    if (!properties_initialized_utf8Encoding_kt_eee1vq) {
      properties_initialized_utf8Encoding_kt_eee1vq = true;
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT_BYTE_SEQUENCE = new Int8Array([-17, -65, -67]);
    }
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).f1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.h();
      while (_iterator__ex2g4s.i()) {
        var element_0 = _iterator__ex2g4s.j();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).g1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (!this.f1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).l = function () {
    return this.k() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.n6_1 = $outer;
    this.m6_1 = 0;
  }
  protoOf(IteratorImpl_0).i = function () {
    return this.m6_1 < this.n6_1.k();
  };
  protoOf(IteratorImpl_0).j = function () {
    if (!this.i())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.m6_1;
    this.m6_1 = _unary__edvuaz + 1 | 0;
    return this.n6_1.m(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.q6_1 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_5.n2(index, this.q6_1.k());
    this.m6_1 = index;
  }
  function Companion_5() {
    this.d2_1 = 2147483639;
  }
  protoOf(Companion_5).e3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).n2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).e2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_5).f6 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(Companion_5).s4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_5).s2 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var e = _iterator__ex2g4s.j();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_5).r2 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    var otherIterator = other.h();
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var elem = _iterator__ex2g4s.j();
      var elemOther = otherIterator.j();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).h = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).r = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.r2(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_5.s2(this);
  };
  function AbstractMap$values$1$iterator$1($entryIterator) {
    this.r6_1 = $entryIterator;
  }
  protoOf(AbstractMap$values$1$iterator$1).i = function () {
    return this.r6_1.i();
  };
  protoOf(AbstractMap$values$1$iterator$1).j = function () {
    return this.r6_1.j().i1();
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.h1()) + '=' + toString_3($this, entry.i1());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.n1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (equals(element.h1(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function Companion_6() {
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap$values$1(this$0) {
    this.s6_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(AbstractMap$values$1).p3 = function (element) {
    return this.s6_1.k1(element);
  };
  protoOf(AbstractMap$values$1).f1 = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.p3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(AbstractMap$values$1).h = function () {
    var entryIterator = this.s6_1.n1().h();
    return new AbstractMap$values$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$values$1).k = function () {
    return this.s6_1.k();
  };
  function AbstractMap() {
    this.y2_1 = null;
    this.z2_1 = null;
  }
  protoOf(AbstractMap).j1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).k1 = function (value) {
    var tmp0 = this.n1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (equals(element.i1(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).a3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.h1();
    var value = entry.i1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).l1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).j1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.k() === other.k()))
      return false;
    var tmp0 = other.n1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (!this.a3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).l1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.i1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.n1());
  };
  protoOf(AbstractMap).k = function () {
    return this.n1().k();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.n1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  protoOf(AbstractMap).m1 = function () {
    if (this.z2_1 == null) {
      var tmp = this;
      tmp.z2_1 = new AbstractMap$values$1(this);
    }
    return ensureNotNull(this.z2_1);
  };
  function Companion_7() {
  }
  protoOf(Companion_7).c3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_7).b3 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    return c.g1(other);
  };
  var Companion_instance_7;
  function Companion_getInstance_7() {
    return Companion_instance_7;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.l()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.k();
    var destination = Array(size);
    var iterator = collection.h();
    var index = 0;
    while (iterator.i()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.j();
    }
    return destination;
  }
  function binarySearch(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.k() : toIndex;
    rangeCheck_0(_this__u8e3s4.k(), fromIndex, toIndex);
    var low = fromIndex;
    var high = toIndex - 1 | 0;
    while (low <= high) {
      var mid = (low + high | 0) >>> 1 | 0;
      var midVal = _this__u8e3s4.m(mid);
      var cmp = compareValues(midVal, element);
      if (cmp < 0)
        low = mid + 1 | 0;
      else if (cmp > 0)
        high = mid - 1 | 0;
      else
        return mid;
    }
    return -(low + 1 | 0) | 0;
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.k() - 1 | 0);
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.k() - 1 | 0;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.m(0));
      default:
        return _this__u8e3s4;
    }
  }
  function rangeCheck_0(size, fromIndex, toIndex) {
    if (fromIndex > toIndex)
      throw IllegalArgumentException_init_$Create$_0('fromIndex (' + fromIndex + ') is greater than toIndex (' + toIndex + ').');
    else if (fromIndex < 0)
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex (' + fromIndex + ') is less than zero.');
    else if (toIndex > size)
      throw IndexOutOfBoundsException_init_$Create$_0('toIndex (' + toIndex + ') is greater than size (' + size + ').');
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.t6_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.l();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).k = function () {
    return 0;
  };
  protoOf(EmptyList).l = function () {
    return true;
  };
  protoOf(EmptyList).u6 = function (element) {
    return false;
  };
  protoOf(EmptyList).f1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.u6(tmp);
  };
  protoOf(EmptyList).m = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).h = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).r = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).i = function () {
    return false;
  };
  protoOf(EmptyIterator).j = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function IndexedValue(index, value) {
    this.v6_1 = index;
    this.w6_1 = value;
  }
  protoOf(IndexedValue).x6 = function () {
    return this.v6_1;
  };
  protoOf(IndexedValue).y6 = function () {
    return this.w6_1;
  };
  protoOf(IndexedValue).toString = function () {
    return 'IndexedValue(index=' + this.v6_1 + ', value=' + toString_0(this.w6_1) + ')';
  };
  protoOf(IndexedValue).hashCode = function () {
    var result = this.v6_1;
    result = imul(result, 31) + (this.w6_1 == null ? 0 : hashCode_0(this.w6_1)) | 0;
    return result;
  };
  protoOf(IndexedValue).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof IndexedValue))
      return false;
    if (!(this.v6_1 === other.v6_1))
      return false;
    if (!equals(this.w6_1, other.w6_1))
      return false;
    return true;
  };
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function IndexingIterable(iteratorFactory) {
    this.z6_1 = iteratorFactory;
  }
  protoOf(IndexingIterable).h = function () {
    return new IndexingIterator(this.z6_1());
  };
  function IndexingIterator(iterator) {
    this.a7_1 = iterator;
    this.b7_1 = 0;
  }
  protoOf(IndexingIterator).i = function () {
    return this.a7_1.i();
  };
  protoOf(IndexingIterator).j = function () {
    var _unary__edvuaz = this.b7_1;
    this.b7_1 = _unary__edvuaz + 1 | 0;
    return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.a7_1.j());
  };
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.q(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (_this__u8e3s4.f(item))
          result = true;
      }
      return result;
    }
  }
  function IntIterator() {
  }
  protoOf(IntIterator).j = function () {
    return this.c7();
  };
  function CharIterator() {
  }
  protoOf(CharIterator).d7 = function () {
    return this.e7();
  };
  protoOf(CharIterator).j = function () {
    return new Char(this.d7());
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.h().j());
      default:
        return _this__u8e3s4;
    }
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.f7_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.l();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).k = function () {
    return 0;
  };
  protoOf(EmptySet).l = function () {
    return true;
  };
  protoOf(EmptySet).u6 = function (element) {
    return false;
  };
  protoOf(EmptySet).f1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.u6(tmp);
  };
  protoOf(EmptySet).g7 = function (elements) {
    return elements.l();
  };
  protoOf(EmptySet).g1 = function (elements) {
    return this.g7(elements);
  };
  protoOf(EmptySet).h = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function compareValues(a, b) {
    if (a === b)
      return 0;
    if (a == null)
      return -1;
    if (b == null)
      return 1;
    return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.h7_1 = entries;
  }
  protoOf(EnumEntriesList).k = function () {
    return this.h7_1.length;
  };
  protoOf(EnumEntriesList).m = function (index) {
    Companion_instance_5.e3(index, this.h7_1.length);
    return this.h7_1[index];
  };
  protoOf(EnumEntriesList).i7 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull_0(this.h7_1, element.p1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).f1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.i7(element instanceof Enum ? element : THROW_CCE());
  };
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Companion_8() {
    Companion_instance_8 = this;
    this.s_1 = new IntRange(1, 0);
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    if (Companion_instance_8 == null)
      new Companion_8();
    return Companion_instance_8;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_8();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).l = function () {
    return this.m7_1 > this.n7_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.l() && other.l() || (this.m7_1 === other.m7_1 && this.n7_1 === other.n7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.l() ? -1 : imul(31, this.m7_1) + this.n7_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.m7_1 + '..' + this.n7_1;
  };
  function Companion_9() {
    Companion_instance_9 = this;
    this.p7_1 = new CharRange(_Char___init__impl__6a9atx(1), _Char___init__impl__6a9atx(0));
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 == null)
      new Companion_9();
    return Companion_instance_9;
  }
  function CharRange(start, endInclusive) {
    Companion_getInstance_9();
    CharProgression.call(this, start, endInclusive, 1);
  }
  protoOf(CharRange).l = function () {
    return Char__compareTo_impl_ypi4mb(this.t7_1, this.u7_1) > 0;
  };
  protoOf(CharRange).equals = function (other) {
    var tmp;
    if (other instanceof CharRange) {
      tmp = this.l() && other.l() || (this.t7_1 === other.t7_1 && this.u7_1 === other.u7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(CharRange).hashCode = function () {
    var tmp;
    if (this.l()) {
      tmp = -1;
    } else {
      // Inline function 'kotlin.code' call
      var this_0 = this.t7_1;
      var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
      var tmp_0 = imul(31, tmp$ret$0);
      // Inline function 'kotlin.code' call
      var this_1 = this.u7_1;
      tmp = tmp_0 + Char__toInt_impl_vasixd(this_1) | 0;
    }
    return tmp;
  };
  protoOf(CharRange).toString = function () {
    return toString(this.t7_1) + '..' + toString(this.u7_1);
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.w7_1 = step;
    this.x7_1 = last;
    this.y7_1 = this.w7_1 > 0 ? first <= last : first >= last;
    this.z7_1 = this.y7_1 ? first : this.x7_1;
  }
  protoOf(IntProgressionIterator).i = function () {
    return this.y7_1;
  };
  protoOf(IntProgressionIterator).c7 = function () {
    var value = this.z7_1;
    if (value === this.x7_1) {
      if (!this.y7_1)
        throw NoSuchElementException_init_$Create$();
      this.y7_1 = false;
    } else {
      this.z7_1 = this.z7_1 + this.w7_1 | 0;
    }
    return value;
  };
  function CharProgressionIterator(first, last, step) {
    CharIterator.call(this);
    this.a8_1 = step;
    var tmp = this;
    // Inline function 'kotlin.code' call
    tmp.b8_1 = Char__toInt_impl_vasixd(last);
    this.c8_1 = this.a8_1 > 0 ? Char__compareTo_impl_ypi4mb(first, last) <= 0 : Char__compareTo_impl_ypi4mb(first, last) >= 0;
    var tmp_0 = this;
    var tmp_1;
    if (this.c8_1) {
      // Inline function 'kotlin.code' call
      tmp_1 = Char__toInt_impl_vasixd(first);
    } else {
      tmp_1 = this.b8_1;
    }
    tmp_0.d8_1 = tmp_1;
  }
  protoOf(CharProgressionIterator).i = function () {
    return this.c8_1;
  };
  protoOf(CharProgressionIterator).e7 = function () {
    var value = this.d8_1;
    if (value === this.b8_1) {
      if (!this.c8_1)
        throw NoSuchElementException_init_$Create$();
      this.c8_1 = false;
    } else {
      this.d8_1 = this.d8_1 + this.a8_1 | 0;
    }
    return numberToChar(value);
  };
  function Companion_10() {
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    return Companion_instance_10;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.m7_1 = start;
    this.n7_1 = getProgressionLastElement(start, endInclusive, step);
    this.o7_1 = step;
  }
  protoOf(IntProgression).h = function () {
    return new IntProgressionIterator(this.m7_1, this.n7_1, this.o7_1);
  };
  protoOf(IntProgression).l = function () {
    return this.o7_1 > 0 ? this.m7_1 > this.n7_1 : this.m7_1 < this.n7_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.l() && other.l() || (this.m7_1 === other.m7_1 && this.n7_1 === other.n7_1 && this.o7_1 === other.o7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.l() ? -1 : imul(31, imul(31, this.m7_1) + this.n7_1 | 0) + this.o7_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.o7_1 > 0 ? '' + this.m7_1 + '..' + this.n7_1 + ' step ' + this.o7_1 : '' + this.m7_1 + ' downTo ' + this.n7_1 + ' step ' + (-this.o7_1 | 0);
  };
  function Companion_11() {
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function CharProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.t7_1 = start;
    var tmp = this;
    // Inline function 'kotlin.code' call
    var tmp_0 = Char__toInt_impl_vasixd(start);
    // Inline function 'kotlin.code' call
    var tmp$ret$1 = Char__toInt_impl_vasixd(endInclusive);
    tmp.u7_1 = numberToChar(getProgressionLastElement(tmp_0, tmp$ret$1, step));
    this.v7_1 = step;
  }
  protoOf(CharProgression).h = function () {
    return new CharProgressionIterator(this.t7_1, this.u7_1, this.v7_1);
  };
  protoOf(CharProgression).l = function () {
    return this.v7_1 > 0 ? Char__compareTo_impl_ypi4mb(this.t7_1, this.u7_1) > 0 : Char__compareTo_impl_ypi4mb(this.t7_1, this.u7_1) < 0;
  };
  protoOf(CharProgression).equals = function (other) {
    var tmp;
    if (other instanceof CharProgression) {
      tmp = this.l() && other.l() || (this.t7_1 === other.t7_1 && this.u7_1 === other.u7_1 && this.v7_1 === other.v7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(CharProgression).hashCode = function () {
    var tmp;
    if (this.l()) {
      tmp = -1;
    } else {
      // Inline function 'kotlin.code' call
      var this_0 = this.t7_1;
      var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
      var tmp_0 = imul(31, tmp$ret$0);
      // Inline function 'kotlin.code' call
      var this_1 = this.u7_1;
      var tmp$ret$1 = Char__toInt_impl_vasixd(this_1);
      tmp = imul(31, tmp_0 + tmp$ret$1 | 0) + this.v7_1 | 0;
    }
    return tmp;
  };
  protoOf(CharProgression).toString = function () {
    return this.v7_1 > 0 ? toString(this.t7_1) + '..' + toString(this.u7_1) + ' step ' + this.v7_1 : toString(this.t7_1) + ' downTo ' + toString(this.u7_1) + ' step ' + (-this.v7_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.g(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.g(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.u5(element.t_1);
        else {
          _this__u8e3s4.g(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$2, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$6 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$6, 0);
    }
    return tmp;
  }
  function iterator(_this__u8e3s4) {
    return new iterator$1(_this__u8e3s4);
  }
  function get_indices_1(_this__u8e3s4) {
    return numberRangeToNumber(0, charSequenceLength(_this__u8e3s4) - 1 | 0);
  }
  function contains_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_0(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function endsWith_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return charSequenceLength(_this__u8e3s4) > 0 && equals_0(charSequenceGet(_this__u8e3s4, get_lastIndex_2(_this__u8e3s4)), char, ignoreCase);
  }
  function replaceRange(_this__u8e3s4, startIndex, endIndex, replacement) {
    if (endIndex < startIndex)
      throw IndexOutOfBoundsException_init_$Create$_0('End index (' + endIndex + ') is less than start index (' + startIndex + ').');
    var sb = StringBuilder_init_$Create$_0();
    // Inline function 'kotlin.text.appendRange' call
    sb.e6(_this__u8e3s4, 0, startIndex);
    sb.g(replacement);
    // Inline function 'kotlin.text.appendRange' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    sb.e6(_this__u8e3s4, endIndex, endIndex_0);
    return sb;
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$4;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$4 = true;
              break $l$block;
            }
          }
          tmp$ret$4 = false;
        }
        if (tmp$ret$4)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function iterator$1($this_iterator) {
    this.f8_1 = $this_iterator;
    CharIterator.call(this);
    this.e8_1 = 0;
  }
  protoOf(iterator$1).e7 = function () {
    var _unary__edvuaz = this.e8_1;
    this.e8_1 = _unary__edvuaz + 1 | 0;
    return charSequenceGet(this.f8_1, _unary__edvuaz);
  };
  protoOf(iterator$1).i = function () {
    return this.e8_1 < charSequenceLength(this.f8_1);
  };
  function UnsafeLazyImpl(initializer) {
    this.g8_1 = initializer;
    this.h8_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).i1 = function () {
    if (this.h8_1 === UNINITIALIZED_VALUE_instance) {
      this.h8_1 = ensureNotNull(this.g8_1)();
      this.g8_1 = null;
    }
    var tmp = this.h8_1;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(UnsafeLazyImpl).i8 = function () {
    return !(this.h8_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.i8() ? toString_0(this.i1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.j8_1 = first;
    this.k8_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.j8_1) + ', ' + toString_0(this.k8_1) + ')';
  };
  protoOf(Pair).x6 = function () {
    return this.j8_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.j8_1 == null ? 0 : hashCode_0(this.j8_1);
    result = imul(result, 31) + (this.k8_1 == null ? 0 : hashCode_0(this.k8_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.j8_1, other.j8_1))
      return false;
    if (!equals(this.k8_1, other.k8_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _ULong___init__impl__c78o9k(data) {
    return data;
  }
  function _ULong___get_data__impl__fggpzb($this) {
    return $this;
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function _get_level__es6iib($this) {
    var tmp = $this.m8_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('level');
    }
  }
  function BrowserEngine(lexicon, certified) {
    this.l8_1 = new Engine(lexicon, certified);
  }
  protoOf(BrowserEngine).daily = function (day, tier) {
    this.m8_1 = this.l8_1.p8(get_entries().m(tier), day);
    var board = {};
    board.wheel = _get_level__es6iib(this).r8_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = _get_level__es6iib(this).t8_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var entry = {};
      entry.word = item.z8_1;
      entry.r = item.a9_1;
      entry.c = item.b9_1;
      entry.dir = item.c9_1;
      destination.f(entry);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    board.words = copyToArray(destination);
    return board;
  };
  protoOf(BrowserEngine).classify = function (word, found) {
    var trace = this.l8_1.d9(_get_level__es6iib(this), word, toSet(found));
    var tmp;
    if (trace instanceof Grid) {
      tmp = contains(found, _get_level__es6iib(this).t8_1.m(trace.e9_1).z8_1) ? 'found' : 'grid';
    } else {
      if (equals(trace, Found_instance)) {
        tmp = 'found';
      } else {
        if (equals(trace, Bonus_instance)) {
          tmp = 'bonus';
        } else {
          if (equals(trace, None_instance)) {
            tmp = 'none';
          } else {
            noWhenBranchMatchedException();
          }
        }
      }
    }
    return tmp;
  };
  function unsignedMod(a, b) {
    // Inline function 'kotlin.toULong' call
    var tmp0 = _ULong___init__impl__c78o9k(a);
    // Inline function 'kotlin.toULong' call
    // Inline function 'kotlin.ULong.rem' call
    var other = _ULong___init__impl__c78o9k(b);
    // Inline function 'kotlin.ULong.toLong' call
    var this_0 = ulongRemainder(tmp0, other);
    return _ULong___get_data__impl__fggpzb(this_0);
  }
  function DataInputStream(bytes) {
    this.f9_1 = bytes;
    this.g9_1 = 0;
  }
  protoOf(DataInputStream).h9 = function () {
    return this.f9_1.length - this.g9_1 | 0;
  };
  protoOf(DataInputStream).i9 = function () {
    var _unary__edvuaz = this.g9_1;
    this.g9_1 = _unary__edvuaz + 1 | 0;
    return this.f9_1[_unary__edvuaz];
  };
  protoOf(DataInputStream).j9 = function () {
    return this.i9() & 255;
  };
  protoOf(DataInputStream).k9 = function () {
    return this.h9() === 0 ? -1 : this.j9();
  };
  protoOf(DataInputStream).l9 = function () {
    return this.j9() << 8 | this.j9();
  };
  protoOf(DataInputStream).m9 = function () {
    return this.l9() << 16 | this.l9();
  };
  protoOf(DataInputStream).n9 = function (target) {
    var tmp0 = this.f9_1;
    var tmp6 = this.g9_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.g9_1 + target.length | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, target, 0, tmp6, endIndex);
    this.g9_1 = this.g9_1 + target.length | 0;
  };
  function binarySearch_0(_this__u8e3s4, word) {
    return binarySearch(asList(_this__u8e3s4), word);
  }
  function binarySearch_1(_this__u8e3s4, element) {
    // Inline function 'kotlin.collections.asList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = asList(_this__u8e3s4);
    return binarySearch(tmp$ret$2, element);
  }
  var Tier_EASY_instance;
  var Tier_MEDIUM_instance;
  var Tier_HARD_instance;
  var Tier_EXPERT_instance;
  function values() {
    return [Tier_EASY_getInstance(), Tier_MEDIUM_getInstance(), Tier_HARD_getInstance(), Tier_EXPERT_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var Tier_entriesInitialized;
  function Tier_initEntries() {
    if (Tier_entriesInitialized)
      return Unit_instance;
    Tier_entriesInitialized = true;
    Tier_EASY_instance = new Tier('EASY', 0);
    Tier_MEDIUM_instance = new Tier('MEDIUM', 1);
    Tier_HARD_instance = new Tier('HARD', 2);
    Tier_EXPERT_instance = new Tier('EXPERT', 3);
  }
  var $ENTRIES;
  function Tier(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Cell(r, c) {
    this.o9_1 = r;
    this.p9_1 = c;
  }
  protoOf(Cell).x6 = function () {
    return this.o9_1;
  };
  protoOf(Cell).y6 = function () {
    return this.p9_1;
  };
  protoOf(Cell).toString = function () {
    return 'Cell(r=' + this.o9_1 + ', c=' + this.p9_1 + ')';
  };
  protoOf(Cell).hashCode = function () {
    var result = this.o9_1;
    result = imul(result, 31) + this.p9_1 | 0;
    return result;
  };
  protoOf(Cell).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Cell))
      return false;
    if (!(this.o9_1 === other.o9_1))
      return false;
    if (!(this.p9_1 === other.p9_1))
      return false;
    return true;
  };
  function Placed(word, r, c, dir) {
    this.z8_1 = word;
    this.a9_1 = r;
    this.b9_1 = c;
    this.c9_1 = dir;
  }
  protoOf(Placed).toString = function () {
    return 'Placed(word=' + this.z8_1 + ', r=' + this.a9_1 + ', c=' + this.b9_1 + ', dir=' + this.c9_1 + ')';
  };
  protoOf(Placed).hashCode = function () {
    var result = getStringHashCode(this.z8_1);
    result = imul(result, 31) + this.a9_1 | 0;
    result = imul(result, 31) + this.b9_1 | 0;
    result = imul(result, 31) + this.c9_1 | 0;
    return result;
  };
  protoOf(Placed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Placed))
      return false;
    if (!(this.z8_1 === other.z8_1))
      return false;
    if (!(this.a9_1 === other.a9_1))
      return false;
    if (!(this.b9_1 === other.b9_1))
      return false;
    if (!(this.c9_1 === other.c9_1))
      return false;
    return true;
  };
  function Level(tier, wheel, root, words, reveal, autoFound, difficulty, step, ops) {
    this.q8_1 = tier;
    this.r8_1 = wheel;
    this.s8_1 = root;
    this.t8_1 = words;
    this.u8_1 = reveal;
    this.v8_1 = autoFound;
    this.w8_1 = difficulty;
    this.x8_1 = step;
    this.y8_1 = ops;
  }
  protoOf(Level).q9 = function (tier, wheel, root, words, reveal, autoFound, difficulty, step, ops) {
    return new Level(tier, wheel, root, words, reveal, autoFound, difficulty, step, ops);
  };
  protoOf(Level).r9 = function (tier, wheel, root, words, reveal, autoFound, difficulty, step, ops, $super) {
    tier = tier === VOID ? this.q8_1 : tier;
    wheel = wheel === VOID ? this.r8_1 : wheel;
    root = root === VOID ? this.s8_1 : root;
    words = words === VOID ? this.t8_1 : words;
    reveal = reveal === VOID ? this.u8_1 : reveal;
    autoFound = autoFound === VOID ? this.v8_1 : autoFound;
    difficulty = difficulty === VOID ? this.w8_1 : difficulty;
    step = step === VOID ? this.x8_1 : step;
    ops = ops === VOID ? this.y8_1 : ops;
    return $super === VOID ? this.q9(tier, wheel, root, words, reveal, autoFound, difficulty, step, ops) : $super.q9.call(this, tier, wheel, root, words, reveal, autoFound, difficulty, step, ops);
  };
  protoOf(Level).toString = function () {
    return 'Level(tier=' + this.q8_1.toString() + ', wheel=' + this.r8_1 + ', root=' + this.s8_1 + ', words=' + toString_1(this.t8_1) + ', reveal=' + toString_1(this.u8_1) + ', autoFound=' + toString_1(this.v8_1) + ', difficulty=' + this.w8_1 + ', step=' + this.x8_1 + ', ops=' + this.y8_1 + ')';
  };
  protoOf(Level).hashCode = function () {
    var result = this.q8_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.r8_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.s8_1) | 0;
    result = imul(result, 31) + hashCode_0(this.t8_1) | 0;
    result = imul(result, 31) + hashCode_0(this.u8_1) | 0;
    result = imul(result, 31) + hashCode_0(this.v8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.w8_1) | 0;
    result = imul(result, 31) + this.x8_1 | 0;
    result = imul(result, 31) + this.y8_1 | 0;
    return result;
  };
  protoOf(Level).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Level))
      return false;
    if (!this.q8_1.equals(other.q8_1))
      return false;
    if (!(this.r8_1 === other.r8_1))
      return false;
    if (!(this.s8_1 === other.s8_1))
      return false;
    if (!equals(this.t8_1, other.t8_1))
      return false;
    if (!equals(this.u8_1, other.u8_1))
      return false;
    if (!equals(this.v8_1, other.v8_1))
      return false;
    if (!equals(this.w8_1, other.w8_1))
      return false;
    if (!(this.x8_1 === other.x8_1))
      return false;
    if (!(this.y8_1 === other.y8_1))
      return false;
    return true;
  };
  function Grid(index) {
    this.e9_1 = index;
  }
  protoOf(Grid).toString = function () {
    return 'Grid(index=' + this.e9_1 + ')';
  };
  protoOf(Grid).hashCode = function () {
    return this.e9_1;
  };
  protoOf(Grid).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Grid))
      return false;
    if (!(this.e9_1 === other.e9_1))
      return false;
    return true;
  };
  function Bonus() {
  }
  protoOf(Bonus).toString = function () {
    return 'Bonus';
  };
  protoOf(Bonus).hashCode = function () {
    return -1060553960;
  };
  protoOf(Bonus).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Bonus))
      return false;
    return true;
  };
  var Bonus_instance;
  function Bonus_getInstance() {
    return Bonus_instance;
  }
  function Found() {
  }
  protoOf(Found).toString = function () {
    return 'Found';
  };
  protoOf(Found).hashCode = function () {
    return -1056853381;
  };
  protoOf(Found).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Found))
      return false;
    return true;
  };
  var Found_instance;
  function Found_getInstance() {
    return Found_instance;
  }
  function None() {
  }
  protoOf(None).toString = function () {
    return 'None';
  };
  protoOf(None).hashCode = function () {
    return 797430047;
  };
  protoOf(None).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof None))
      return false;
    return true;
  };
  var None_instance;
  function None_getInstance() {
    return None_instance;
  }
  function Engine(lexicon, certified, yo) {
    yo = yo === VOID ? null : yo;
    this.n8_1 = new Lexicon(lexicon, yo);
    this.o8_1 = readCertified(certified, this.n8_1);
  }
  protoOf(Engine).p8 = function (tier, day) {
    // Inline function 'kotlin.require' call
    if (!(day >= 0)) {
      var message = 'Daily day out of range: ' + day;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return generate(this.n8_1, tier, this.o8_1.m(tier.p1_1).v9(VOID, 0), day, new Long(1095322715, 68));
  };
  protoOf(Engine).d9 = function (level, traced, found) {
    return this.n8_1.ha(level.t8_1, level.r8_1, traced, found);
  };
  function Tier_EASY_getInstance() {
    Tier_initEntries();
    return Tier_EASY_instance;
  }
  function Tier_MEDIUM_getInstance() {
    Tier_initEntries();
    return Tier_MEDIUM_instance;
  }
  function Tier_HARD_getInstance() {
    Tier_initEntries();
    return Tier_HARD_instance;
  }
  function Tier_EXPERT_getInstance() {
    Tier_initEntries();
    return Tier_EXPERT_instance;
  }
  function ascii(_this__u8e3s4, length) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int8Array(length);
    _this__u8e3s4.n9(this_0);
    return decodeToString(this_0);
  }
  function letters(_this__u8e3s4, length, alphabet) {
    var tmp;
    if (alphabet.equals(Alphabet_ENGLISH_getInstance())) {
      tmp = ascii(_this__u8e3s4, length);
    } else {
      var tmp_0 = 0;
      var tmp_1 = charArray(length);
      while (tmp_0 < length) {
        var tmp_2 = tmp_0;
        var index = _this__u8e3s4.j9();
        // Inline function 'kotlin.require' call
        if (!(index < alphabet.la_1)) {
          var message = 'Invalid letter code ' + index;
          throw IllegalArgumentException_init_$Create$_0(toString_1(message));
        }
        tmp_1[tmp_2] = charCodeAt(alphabet.ka_1, index);
        tmp_0 = tmp_0 + 1 | 0;
      }
      tmp = concatToString(tmp_1);
    }
    return tmp;
  }
  function u24(_this__u8e3s4) {
    return _this__u8e3s4.j9() << 16 | _this__u8e3s4.l9();
  }
  function expectEnd(_this__u8e3s4) {
    // Inline function 'kotlin.require' call
    if (!(_this__u8e3s4.k9() === -1)) {
      var message = 'Unexpected trailing asset bytes';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function readAsset(asset, magic) {
    // Inline function 'kotlin.require' call
    if (!(asset.length >= 6)) {
      var message = 'Truncated ' + magic + ' header';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.apply' call
    var this_0 = new DataInputStream(asset);
    // Inline function 'kotlin.require' call
    if (!(ascii(this_0, 4) === magic && this_0.j9() === 2 && this_0.j9() === 2)) {
      var message_0 = 'Invalid ' + magic + ' magic or version';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
    }
    return this_0;
  }
  function CertifiedTier(roots, openingCount, chaos) {
    chaos = chaos === VOID ? new Int32Array(0) : chaos;
    this.s9_1 = roots;
    this.t9_1 = openingCount;
    this.u9_1 = chaos;
  }
  protoOf(CertifiedTier).x6 = function () {
    return this.s9_1;
  };
  protoOf(CertifiedTier).y6 = function () {
    return this.t9_1;
  };
  protoOf(CertifiedTier).ma = function () {
    return this.u9_1;
  };
  protoOf(CertifiedTier).na = function (roots, openingCount, chaos) {
    return new CertifiedTier(roots, openingCount, chaos);
  };
  protoOf(CertifiedTier).v9 = function (roots, openingCount, chaos, $super) {
    roots = roots === VOID ? this.s9_1 : roots;
    openingCount = openingCount === VOID ? this.t9_1 : openingCount;
    chaos = chaos === VOID ? this.u9_1 : chaos;
    return $super === VOID ? this.na(roots, openingCount, chaos) : $super.na.call(this, roots, openingCount, chaos);
  };
  protoOf(CertifiedTier).toString = function () {
    return 'CertifiedTier(roots=' + toString_1(this.s9_1) + ', openingCount=' + this.t9_1 + ', chaos=' + toString_1(this.u9_1) + ')';
  };
  protoOf(CertifiedTier).hashCode = function () {
    var result = hashCode_0(this.s9_1);
    result = imul(result, 31) + this.t9_1 | 0;
    result = imul(result, 31) + hashCode_0(this.u9_1) | 0;
    return result;
  };
  protoOf(CertifiedTier).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CertifiedTier))
      return false;
    if (!equals(this.s9_1, other.s9_1))
      return false;
    if (!(this.t9_1 === other.t9_1))
      return false;
    if (!equals(this.u9_1, other.u9_1))
      return false;
    return true;
  };
  function readCertified(bytes, lex) {
    var input = readAsset(bytes, 'WWCR');
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var count = input.l9();
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(1 <= count ? count <= (input.h9() / 3 | 0) : false)) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message));
      }
      var tmp = 0;
      var tmp_0 = new Int32Array(count);
      while (tmp < count) {
        var tmp_1 = tmp;
        var id = u24(input);
        var tmp_2;
        if ((0 <= id ? id <= (lex.y9_1.length - 1 | 0) : false) && lex.sb(id, 1)) {
          var progression = lex.rb(item).oa_1;
          var containsLower = progression.m7_1;
          var containsUpper = progression.n7_1;
          var containsArg = lex.y9_1[id].length;
          tmp_2 = containsLower <= containsArg ? containsArg <= containsUpper : false;
        } else {
          tmp_2 = false;
        }
        // Inline function 'kotlin.require' call
        // Inline function 'kotlin.require' call
        if (!tmp_2) {
          var message_0 = 'Failed requirement.';
          throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
        }
        tmp_0[tmp_1] = id;
        tmp = tmp + 1 | 0;
      }
      destination.f(tmp_0);
    }
    var roots = destination;
    var yo = lex.w9_1.equals(Alphabet_RUSSIAN_YO_getInstance());
    var legacy = input.h9() === 0 && !yo;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(roots, 10));
    var _iterator__ex2g4s_0 = roots.h();
    while (_iterator__ex2g4s_0.i()) {
      var item_0 = _iterator__ex2g4s_0.j();
      var tmp_3;
      if (legacy) {
        // Inline function 'kotlin.comparisons.minOf' call
        var b = item_0.length;
        tmp_3 = Math.min(10, b);
      } else {
        tmp_3 = input.j9();
      }
      var openingCount = tmp_3;
      var tmp_4;
      if (1 <= openingCount) {
        // Inline function 'kotlin.comparisons.minOf' call
        var b_0 = item_0.length;
        tmp_4 = openingCount <= Math.min(40, b_0);
      } else {
        tmp_4 = false;
      }
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!tmp_4) {
        var message_1 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
      }
      var tmp$ret$15 = new CertifiedTier(item_0, openingCount);
      destination_0.f(tmp$ret$15);
    }
    var tiers = destination_0;
    var tmp_5;
    if (input.h9() === 0 && !yo) {
      tmp_5 = tiers;
    } else {
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tiers, 10));
      var index = 0;
      var _iterator__ex2g4s_1 = tiers.h();
      while (_iterator__ex2g4s_1.i()) {
        var item_1 = _iterator__ex2g4s_1.j();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var i = checkIndexOverflow(_unary__edvuaz);
        var count_0 = input.l9();
        // Inline function 'kotlin.require' call
        // Inline function 'kotlin.require' call
        if (!(count_0 <= (input.h9() / 3 | 0))) {
          var message_2 = 'Failed requirement.';
          throw IllegalArgumentException_init_$Create$_0(toString_1(message_2));
        }
        var tmp_6 = 0;
        var tmp_7 = new Int32Array(count_0);
        while (tmp_6 < count_0) {
          var tmp_8 = tmp_6;
          // Inline function 'kotlin.also' call
          var this_1 = u24(input);
          var tmp_9;
          if ((0 <= this_1 ? this_1 <= (lex.y9_1.length - 1 | 0) : false) && lex.sb(this_1, 4)) {
            var progression_0 = lex.rb(get_entries().m(i)).oa_1;
            var containsLower_0 = progression_0.m7_1;
            var containsUpper_0 = progression_0.n7_1;
            var containsArg_0 = lex.y9_1[this_1].length;
            tmp_9 = containsLower_0 <= containsArg_0 ? containsArg_0 <= containsUpper_0 : false;
          } else {
            tmp_9 = false;
          }
          // Inline function 'kotlin.require' call
          // Inline function 'kotlin.require' call
          if (!tmp_9) {
            var message_3 = 'Failed requirement.';
            throw IllegalArgumentException_init_$Create$_0(toString_1(message_3));
          }
          tmp_7[tmp_8] = this_1;
          tmp_6 = tmp_6 + 1 | 0;
        }
        var tmp$ret$27 = item_1.v9(VOID, VOID, tmp_7);
        destination_1.f(tmp$ret$27);
      }
      tmp_5 = destination_1;
    }
    var chaos = tmp_5;
    var tmp$ret$30;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_10;
      if (isInterface(chaos, Collection)) {
        tmp_10 = chaos.l();
      } else {
        tmp_10 = false;
      }
      if (tmp_10) {
        tmp$ret$30 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_2 = chaos.h();
      while (_iterator__ex2g4s_2.i()) {
        var element = _iterator__ex2g4s_2.j();
        if (!(toSet_0(element.s9_1).k() === element.s9_1.length && toSet_0(element.u9_1).k() === element.u9_1.length)) {
          tmp$ret$30 = false;
          break $l$block_0;
        }
      }
      tmp$ret$30 = true;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp$ret$30) {
      var message_4 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_4));
    }
    expectEnd(input);
    return chaos;
  }
  function find($this, word) {
    var containsArg = word.length;
    if (!(3 <= containsArg ? containsArg <= 8 : false))
      return -1;
    var found = binarySearch_0($this.yb_1, word);
    var block = found >= 0 ? found : (-found | 0) - 2 | 0;
    if (block < 0)
      return -1;
    var offset = $this.vb_1[block];
    var previous = '';
    // Inline function 'kotlin.comparisons.minOf' call
    var b = $this.ub_1 - imul(block, 32) | 0;
    // Inline function 'kotlin.repeat' call
    var times = Math.min(32, b);
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var decoded = decode($this, offset, previous);
        var tag = $this.wb_1[offset + 1 | 0] & 255;
        if (decoded === word)
          return imul(block, 32) + index | 0;
        if (compareTo(decoded, word) > 0)
          return -1;
        previous = decoded;
        offset = offset + (2 + tag | 0) | 0;
      }
       while (inductionVariable < times);
    return -1;
  }
  function decode($this, offset, previous) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= offset ? offset < ($this.wb_1.length - 1 | 0) : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var prefix = $this.wb_1[offset];
    var suffix = $this.wb_1[offset + 1 | 0] & 255;
    var tmp;
    var tmp_0;
    if ((0 <= prefix ? prefix <= previous.length : false) && suffix > 0) {
      var containsArg = prefix + suffix | 0;
      tmp_0 = 3 <= containsArg ? containsArg <= 8 : false;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = ((offset + 2 | 0) + suffix | 0) <= $this.wb_1.length;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
    }
    // Inline function 'kotlin.text.buildString' call
    var capacity = prefix + suffix | 0;
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$(capacity);
    this_0.d6(previous, 0, prefix);
    var inductionVariable = 0;
    if (inductionVariable < suffix)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var index = $this.wb_1[(offset + 2 | 0) + i | 0];
        // Inline function 'kotlin.require' call
        // Inline function 'kotlin.require' call
        if (!(0 <= index ? index < $this.xb_1.la_1 : false)) {
          var message_1 = 'Failed requirement.';
          throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
        }
        this_0.u5(charCodeAt($this.xb_1.ka_1, index));
      }
       while (inductionVariable < suffix);
    return this_0.toString();
  }
  function BonusForms(input, yo) {
    yo = yo === VOID ? null : yo;
    this.tb_1 = yo;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = input.m9();
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(1 <= this_0 ? this_0 <= (input.h9() / 3 | 0) : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    tmp.ub_1 = this_0;
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = ((this.ub_1 + 32 | 0) - 1 | 0) / 32 | 0;
    var tmp_3 = new Int32Array(tmp_2);
    while (tmp_1 < tmp_2) {
      tmp_3[tmp_1] = input.m9();
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.vb_1 = tmp_3;
    var tmp_4 = this;
    // Inline function 'kotlin.also' call
    var this_1 = new Int8Array(input.h9());
    input.n9(this_1);
    tmp_4.wb_1 = this_1;
    this.xb_1 = Alphabet_RUSSIAN_getInstance();
    var tmp_5 = this;
    var tmp_6 = 0;
    var tmp_7 = this.vb_1.length;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_8 = Array(tmp_7);
    while (tmp_6 < tmp_7) {
      var tmp_9 = tmp_6;
      var offset = this.vb_1[tmp_9];
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!((0 <= offset ? offset < (this.wb_1.length - 2 | 0) : false) && (tmp_9 === 0 && offset === 0 || (tmp_9 > 0 && offset > this.vb_1[tmp_9 - 1 | 0])))) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
      }
      tmp_8[tmp_9] = decode(this, offset, '');
      tmp_6 = tmp_6 + 1 | 0;
    }
    // Inline function 'kotlin.also' call
    var tmp0 = until(1, tmp_8.length);
    var tmp$ret$13;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_10;
      if (isInterface(tmp0, Collection)) {
        tmp_10 = tmp0.l();
      } else {
        tmp_10 = false;
      }
      if (tmp_10) {
        tmp$ret$13 = true;
        break $l$block_0;
      }
      var inductionVariable = tmp0.m7_1;
      var last = tmp0.n7_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (!(compareTo(tmp_8[it], tmp_8[it - 1 | 0]) > 0)) {
            tmp$ret$13 = false;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$13 = true;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp$ret$13) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
    }
    tmp_5.yb_1 = tmp_8;
  }
  protoOf(BonusForms).zb = function (word) {
    return this.ac(replace(word, _Char___init__impl__6a9atx(1105), _Char___init__impl__6a9atx(1077))).f1(word) ? Bonus_instance : None_instance;
  };
  protoOf(BonusForms).ac = function (folded) {
    var form = find(this, folded);
    var tmp;
    if (form < 0) {
      tmp = emptyList();
    } else {
      var tmp0_safe_receiver = this.tb_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ec(form, folded);
      tmp = tmp1_elvis_lhs == null ? listOf(folded) : tmp1_elvis_lhs;
    }
    return tmp;
  };
  function places($this, _this__u8e3s4, count) {
    var last = {_v: -1};
    var tmp = 0;
    var tmp_0 = new Int32Array(count);
    while (tmp < count) {
      var tmp_1 = tmp;
      var gap = 0;
      var shift = 0;
      do {
        var byte = _this__u8e3s4.j9();
        gap = gap | (byte & 127) << shift;
        shift = shift + 7 | 0;
      }
       while (byte > 127);
      last._v = last._v + (gap + 1 | 0) | 0;
      tmp_0[tmp_1] = last._v;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function YoSpellings(input) {
    this.bc_1 = places(this, input, u24(input));
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = new Int8Array(this.bc_1.length);
    input.n9(this_0);
    tmp.cc_1 = this_0;
    this.dc_1 = places(this, input, input.j9());
    var tmp0 = this.cc_1;
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (!!((element & 31) === 0)) {
          tmp$ret$3 = false;
          break $l$block;
        }
      }
      tmp$ret$3 = true;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp$ret$3) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    expectEnd(input);
  }
  protoOf(YoSpellings).ec = function (form, folded) {
    var tmp0 = this.cc_1;
    // Inline function 'kotlin.collections.getOrElse' call
    var index = binarySearch_1(this.bc_1, form);
    var tmp;
    if (0 <= index ? index <= (tmp0.length - 1 | 0) : false) {
      tmp = tmp0[index];
    } else {
      return null;
    }
    var mark = tmp;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    if (!((mark & 16) === 0)) {
      this_0.f(folded);
    }
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = get_indices_1(folded);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0_0.m7_1;
    var last = tmp0_0.n7_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (charCodeAt(folded, it) === _Char___init__impl__6a9atx(1077)) {
          destination.f(element);
        }
      }
       while (!(element === last));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s = destination.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      if (!((mark & 15 & 1 << checkIndexOverflow(_unary__edvuaz)) === 0)) {
        // Inline function 'kotlin.text.replaceRange' call
        var endIndex = item + 1 | 0;
        var tmp$ret$4 = toString_1(replaceRange(isCharSequence(folded) ? folded : THROW_CCE(), item, endIndex, '\u0451'));
        this_0.f(tmp$ret$4);
      }
    }
    var words = this_0.f3();
    return !((mark & 32) === 0) ? reversed(words) : words;
  };
  function get_tiers() {
    _init_properties_Generator_kt__2nz9un();
    return tiers;
  }
  var tiers;
  function get_russianTiers() {
    _init_properties_Generator_kt__2nz9un();
    return russianTiers;
  }
  var russianTiers;
  function Rules(wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic) {
    dense = dense === VOID ? false : dense;
    width = width === VOID ? 9 : width;
    height = height === VOID ? 7 : height;
    minLen = minLen === VOID ? 3 : minLen;
    full = full === VOID ? 0 : full;
    scowl = scowl === VOID ? dense ? 50 : 35 : scowl;
    family = family === VOID ? dense ? 2 : 1 : family;
    beam = beam === VOID ? 8 : beam;
    moves = moves === VOID ? 6 : moves;
    restarts = restarts === VOID ? 192 : restarts;
    rankWeight = rankWeight === VOID ? 0.015 : rankWeight;
    fixed = fixed === VOID ? false : fixed;
    elbow = elbow === VOID ? dense ? 1.0 : 0.5 : elbow;
    lengthWeight = lengthWeight === VOID ? 1.5 : lengthWeight;
    growthPenalty = growthPenalty === VOID ? 0.6 : growthPenalty;
    russianPrimary = russianPrimary === VOID ? false : russianPrimary;
    rare = rare === VOID ? 0 : rare;
    rareBonus = rareBonus === VOID ? 0.0 : rareBonus;
    classic = classic === VOID ? false : classic;
    open = open === VOID ? false : open;
    chaotic = chaotic === VOID ? false : chaotic;
    this.oa_1 = wheel;
    this.pa_1 = effective;
    this.qa_1 = rank;
    this.ra_1 = rootRank;
    this.sa_1 = short;
    this.ta_1 = duplicates;
    this.ua_1 = budget;
    this.va_1 = dense;
    this.wa_1 = width;
    this.xa_1 = height;
    this.ya_1 = minLen;
    this.za_1 = full;
    this.ab_1 = scowl;
    this.bb_1 = family;
    this.cb_1 = beam;
    this.db_1 = moves;
    this.eb_1 = restarts;
    this.fb_1 = rankWeight;
    this.gb_1 = fixed;
    this.hb_1 = elbow;
    this.ib_1 = lengthWeight;
    this.jb_1 = growthPenalty;
    this.kb_1 = russianPrimary;
    this.lb_1 = rare;
    this.mb_1 = rareBonus;
    this.nb_1 = classic;
    this.ob_1 = open;
    this.pb_1 = chaotic;
    this.qb_1 = this.pa_1.n7_1 + this.za_1 | 0;
  }
  protoOf(Rules).fc = function (lex, id) {
    var length = lex.y9_1[id].length;
    return length >= this.ya_1 && !lex.sb(id, 16) && this.gc(lex, id, length >= 5 ? 12000 : 5000);
  };
  protoOf(Rules).gc = function (lex, id, rankCap) {
    var tmp;
    var containsArg = lex.hc(id, this.kb_1);
    if (1 <= containsArg ? containsArg <= rankCap : false) {
      tmp = lex.w9_1.ic() || lex.aa_1[id] <= (lex.y9_1[id].length === 3 ? 35 : this.ab_1);
    } else {
      tmp = false;
    }
    var common = tmp;
    return lex.sb(id, 16) && !(this.nb_1 && lex.jc(id)) ? this.ob_1 || this.lb_1 > 0 || (this.mb_1 > 0 && common) : common;
  };
  protoOf(Rules).kc = function (lex, id, rankCap, $super) {
    rankCap = rankCap === VOID ? this.qa_1 : rankCap;
    return $super === VOID ? this.gc(lex, id, rankCap) : $super.gc.call(this, lex, id, rankCap);
  };
  protoOf(Rules).lc = function (wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic) {
    return new Rules(wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic);
  };
  protoOf(Rules).mc = function (wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic, $super) {
    wheel = wheel === VOID ? this.oa_1 : wheel;
    effective = effective === VOID ? this.pa_1 : effective;
    rank = rank === VOID ? this.qa_1 : rank;
    rootRank = rootRank === VOID ? this.ra_1 : rootRank;
    short = short === VOID ? this.sa_1 : short;
    duplicates = duplicates === VOID ? this.ta_1 : duplicates;
    budget = budget === VOID ? this.ua_1 : budget;
    dense = dense === VOID ? this.va_1 : dense;
    width = width === VOID ? this.wa_1 : width;
    height = height === VOID ? this.xa_1 : height;
    minLen = minLen === VOID ? this.ya_1 : minLen;
    full = full === VOID ? this.za_1 : full;
    scowl = scowl === VOID ? this.ab_1 : scowl;
    family = family === VOID ? this.bb_1 : family;
    beam = beam === VOID ? this.cb_1 : beam;
    moves = moves === VOID ? this.db_1 : moves;
    restarts = restarts === VOID ? this.eb_1 : restarts;
    rankWeight = rankWeight === VOID ? this.fb_1 : rankWeight;
    fixed = fixed === VOID ? this.gb_1 : fixed;
    elbow = elbow === VOID ? this.hb_1 : elbow;
    lengthWeight = lengthWeight === VOID ? this.ib_1 : lengthWeight;
    growthPenalty = growthPenalty === VOID ? this.jb_1 : growthPenalty;
    russianPrimary = russianPrimary === VOID ? this.kb_1 : russianPrimary;
    rare = rare === VOID ? this.lb_1 : rare;
    rareBonus = rareBonus === VOID ? this.mb_1 : rareBonus;
    classic = classic === VOID ? this.nb_1 : classic;
    open = open === VOID ? this.ob_1 : open;
    chaotic = chaotic === VOID ? this.pb_1 : chaotic;
    return $super === VOID ? this.lc(wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic) : $super.lc.call(this, wheel, effective, rank, rootRank, short, duplicates, budget, dense, width, height, minLen, full, scowl, family, beam, moves, restarts, rankWeight, fixed, elbow, lengthWeight, growthPenalty, russianPrimary, rare, rareBonus, classic, open, chaotic);
  };
  protoOf(Rules).toString = function () {
    return 'Rules(wheel=' + this.oa_1.toString() + ', effective=' + this.pa_1.toString() + ', rank=' + this.qa_1 + ', rootRank=' + this.ra_1 + ', short=' + this.sa_1 + ', duplicates=' + this.ta_1 + ', budget=' + this.ua_1 + ', dense=' + this.va_1 + ', width=' + this.wa_1 + ', height=' + this.xa_1 + ', minLen=' + this.ya_1 + ', full=' + this.za_1 + ', scowl=' + this.ab_1 + ', family=' + this.bb_1 + ', beam=' + this.cb_1 + ', moves=' + this.db_1 + ', restarts=' + this.eb_1 + ', rankWeight=' + this.fb_1 + ', fixed=' + this.gb_1 + ', elbow=' + this.hb_1 + ', lengthWeight=' + this.ib_1 + ', growthPenalty=' + this.jb_1 + ', russianPrimary=' + this.kb_1 + ', rare=' + this.lb_1 + ', rareBonus=' + this.mb_1 + ', classic=' + this.nb_1 + ', open=' + this.ob_1 + ', chaotic=' + this.pb_1 + ')';
  };
  protoOf(Rules).hashCode = function () {
    var result = this.oa_1.hashCode();
    result = imul(result, 31) + this.pa_1.hashCode() | 0;
    result = imul(result, 31) + this.qa_1 | 0;
    result = imul(result, 31) + this.ra_1 | 0;
    result = imul(result, 31) + this.sa_1 | 0;
    result = imul(result, 31) + this.ta_1 | 0;
    result = imul(result, 31) + this.ua_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.va_1) | 0;
    result = imul(result, 31) + this.wa_1 | 0;
    result = imul(result, 31) + this.xa_1 | 0;
    result = imul(result, 31) + this.ya_1 | 0;
    result = imul(result, 31) + this.za_1 | 0;
    result = imul(result, 31) + this.ab_1 | 0;
    result = imul(result, 31) + this.bb_1 | 0;
    result = imul(result, 31) + this.cb_1 | 0;
    result = imul(result, 31) + this.db_1 | 0;
    result = imul(result, 31) + this.eb_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.fb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.gb_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.hb_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ib_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.jb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.kb_1) | 0;
    result = imul(result, 31) + this.lb_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.mb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.nb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ob_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.pb_1) | 0;
    return result;
  };
  protoOf(Rules).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Rules))
      return false;
    if (!this.oa_1.equals(other.oa_1))
      return false;
    if (!this.pa_1.equals(other.pa_1))
      return false;
    if (!(this.qa_1 === other.qa_1))
      return false;
    if (!(this.ra_1 === other.ra_1))
      return false;
    if (!(this.sa_1 === other.sa_1))
      return false;
    if (!(this.ta_1 === other.ta_1))
      return false;
    if (!(this.ua_1 === other.ua_1))
      return false;
    if (!(this.va_1 === other.va_1))
      return false;
    if (!(this.wa_1 === other.wa_1))
      return false;
    if (!(this.xa_1 === other.xa_1))
      return false;
    if (!(this.ya_1 === other.ya_1))
      return false;
    if (!(this.za_1 === other.za_1))
      return false;
    if (!(this.ab_1 === other.ab_1))
      return false;
    if (!(this.bb_1 === other.bb_1))
      return false;
    if (!(this.cb_1 === other.cb_1))
      return false;
    if (!(this.db_1 === other.db_1))
      return false;
    if (!(this.eb_1 === other.eb_1))
      return false;
    if (!equals(this.fb_1, other.fb_1))
      return false;
    if (!(this.gb_1 === other.gb_1))
      return false;
    if (!equals(this.hb_1, other.hb_1))
      return false;
    if (!equals(this.ib_1, other.ib_1))
      return false;
    if (!equals(this.jb_1, other.jb_1))
      return false;
    if (!(this.kb_1 === other.kb_1))
      return false;
    if (!(this.lb_1 === other.lb_1))
      return false;
    if (!equals(this.mb_1, other.mb_1))
      return false;
    if (!(this.nb_1 === other.nb_1))
      return false;
    if (!(this.ob_1 === other.ob_1))
      return false;
    if (!(this.pb_1 === other.pb_1))
      return false;
    return true;
  };
  function get_rules(_this__u8e3s4) {
    _init_properties_Generator_kt__2nz9un();
    return get_tiers().m(_this__u8e3s4.p1_1);
  }
  function get_id(_this__u8e3s4) {
    _init_properties_Generator_kt__2nz9un();
    return add(numberToLong(_this__u8e3s4.p1_1), new Long(1, 0));
  }
  function rulesFor(tier, alphabet) {
    _init_properties_Generator_kt__2nz9un();
    return alphabet.equals(Alphabet_RUSSIAN_YO_getInstance()) && tier.equals(Tier_EXPERT_getInstance()) ? get_russianTiers().m(3).mc(VOID, VOID, VOID, VOID, VOID, VOID, 1200000) : alphabet.ic() ? get_russianTiers().m(tier.p1_1) : get_rules(tier);
  }
  function Ops(count) {
    count = count === VOID ? 0 : count;
    this.nc_1 = count;
  }
  function levelRng(tier, root, seed) {
    _init_properties_Generator_kt__2nz9un();
    // Inline function 'kotlin.collections.sumOf' call
    var this_0 = withIndex(root);
    var sum = new Long(0, 0);
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp = sum;
      var i = element.x6();
      var ch = element.y6().t_1;
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char__toInt_impl_vasixd(ch);
      var tmp$ret$1 = shiftLeft(fromInt(tmp$ret$0), imul(5, i));
      sum = add(tmp, tmp$ret$1);
    }
    var packedRoot = sum;
    return new Rng(mix(longArrayOf([new Long(2, 0), get_id(tier), seed, packedRoot])));
  }
  function obviousCoverage(lex, rules, root, state) {
    _init_properties_Generator_kt__2nz9un();
    var tmp0 = lex.oc(root, rules.ya_1);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (rules.fc(lex, element)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var total = tmp$ret$0;
    var tmp_0;
    if (total === 0) {
      tmp_0 = 1.0;
    } else {
      var tmp0_0 = state.sc_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.count' call
        var tmp_1;
        if (isInterface(tmp0_0, Collection)) {
          tmp_1 = tmp0_0.l();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$2 = 0;
          break $l$block_0;
        }
        var count_0 = 0;
        var _iterator__ex2g4s_0 = tmp0_0.h();
        while (_iterator__ex2g4s_0.i()) {
          var element_0 = _iterator__ex2g4s_0.j();
          if (rules.fc(lex, element_0.dd_1.xc_1)) {
            count_0 = count_0 + 1 | 0;
            checkCountOverflow(count_0);
          }
        }
        tmp$ret$2 = count_0;
      }
      tmp_0 = tmp$ret$2 / total;
    }
    return tmp_0;
  }
  function generate(lex, tier, pool, index, salt, chaotic) {
    chaotic = chaotic === VOID ? false : chaotic;
    _init_properties_Generator_kt__2nz9un();
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var certified = pool.x6();
    var openingCount = pool.y6();
    var chaos = pool.ma();
    // Inline function 'kotlin.comparisons.minOf' call
    var openingLevels = Math.min(10, openingCount);
    var onboarding = index < openingLevels;
    var tmp;
    if (onboarding) {
      // Inline function 'kotlin.comparisons.minOf' call
      var a = index / 2 | 0;
      tmp = Math.min(a, 2);
    } else {
      tmp = index % 5 | 0;
    }
    var phase = tmp;
    var phaseSize = certified.length / 5 | 0;
    var cycle = index / certified.length | 0;
    var j = onboarding ? index : generate$rootIndex(phaseSize, cycle, tier, salt, index);
    while (!onboarding && cycle === 0 && j < openingLevels)
      j = generate$rootIndex(phaseSize, cycle, tier, salt, j);
    if (cycle === 0 && !equalsLong(salt, new Long(0, 0)) && j < openingCount) {
      var first = convertToInt(unsignedMod(salt, fromInt(openingCount)));
      var tmp_0;
      if (j === 0) {
        tmp_0 = first;
      } else {
        var slot = permIndex(openingCount - 1 | 0, j - 1 | 0, mix(longArrayOf([get_id(tier), salt])));
        tmp_0 = slot < first ? slot : slot + 1 | 0;
      }
      j = tmp_0;
    }
    var range = lex.rb(tier).pa_1;
    var target = range.m7_1 + (range.n7_1 - range.m7_1 | 0) * (phase / 4.0);
    var seed = equalsLong(salt, new Long(0, 0)) ? fromInt(index) : mix(longArrayOf([salt, fromInt(index)]));
    var tmp0 = until(0, chaos.length);
    var tmp$ret$6;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = tmp0.m7_1;
      var last = tmp0.n7_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if ((openingLevels + (imul(it, certified.length - openingLevels | 0) / chaos.length | 0) | 0) === (index % certified.length | 0)) {
            tmp$ret$6 = element;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$6 = null;
    }
    var slot_0 = tmp$ret$6;
    var rootId = chaotic && !onboarding && !(slot_0 == null) ? chaos[permIndex(chaos.length, slot_0, mix(longArrayOf([get_id(tier), new Long(805381, 0), salt])))] : certified[j];
    var tmp_1 = equalsLong(salt, new Long(0, 0)) ? new Long(0, 0) : seed;
    var tmp_2;
    if (chaotic) {
      tmp_2 = generate$lambda(lex, tier, pool, index, salt);
    } else {
      tmp_2 = null;
    }
    return generate_0(lex, tier, rootId, seed, target, onboarding, tmp_1, chaotic, tmp_2);
  }
  function generate_0(lex, tier, rootId, seedIndex, target, onboarding, onboardingSeed, chaotic, fallback) {
    target = target === VOID ? null : target;
    onboarding = onboarding === VOID ? false : onboarding;
    onboardingSeed = onboardingSeed === VOID ? new Long(0, 0) : onboardingSeed;
    chaotic = chaotic === VOID ? false : chaotic;
    fallback = fallback === VOID ? null : fallback;
    _init_properties_Generator_kt__2nz9un();
    var rules = lex.gd(tier, chaotic);
    var root = lex.y9_1[rootId];
    var total = {_v: 0};
    if (onboarding) {
      var tmp0_elvis_lhs = generate$deliver(tier, root, lex, rules, rootId, total, onboarding, new Long(0, 0), null, 0);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        var tmp_0;
        if (!(fallback == null)) {
          tmp_0 = fallback();
        } else {
          var message = 'Certified root ' + root + ' failed its probe for ' + tier.toString();
          throw IllegalStateException_init_$Create$_0(toString_1(message));
        }
        return tmp_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var probe = tmp;
      if (equalsLong(seedIndex, new Long(0, 0)))
        return probe;
      var ramped = generate$deliver(tier, root, lex, rules, rootId, total, onboarding, onboardingSeed, target, 0);
      var tmp_1;
      if (ramped == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_2;
        if (ramped.w8_1 <= probe.w8_1) {
          tmp_2 = ramped;
        } else {
          tmp_2 = null;
        }
        tmp_1 = tmp_2;
      }
      var tmp2_elvis_lhs = tmp_1;
      return tmp2_elvis_lhs == null ? probe.r9(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, total._v) : tmp2_elvis_lhs;
    }
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$2 = add(seedIndex, fromInt(1));
    // Inline function 'kotlin.longArrayOf' call
    var seeds = longArrayOf([tmp$ret$2, bitwiseAnd(mix(longArrayOf([seedIndex, new Long(1, 0)])), new Long(2147483647, 0)), bitwiseAnd(mix(longArrayOf([seedIndex, new Long(2, 0)])), new Long(2147483647, 0)), new Long(0, 0)]);
    var inductionVariable = 0;
    var last = seeds.length;
    while (inductionVariable < last) {
      var step = inductionVariable;
      var seed = seeds[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp3_safe_receiver = generate$deliver(tier, root, lex, rules, rootId, total, onboarding, seed, target, step);
      if (tmp3_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return tmp3_safe_receiver;
      }
    }
    if (!(fallback == null))
      return fallback();
    // Inline function 'kotlin.error' call
    var message_0 = 'Certified root ' + root + ' failed its probe for ' + tier.toString();
    throw IllegalStateException_init_$Create$_0(toString_1(message_0));
  }
  function assemble(lex, tier, root, state, rng, step, ops) {
    _init_properties_Generator_kt__2nz9un();
    var box = state.uc_1;
    var transposed = box.ld() > box.md();
    // Inline function 'kotlin.collections.map' call
    var this_0 = state.sc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var _destruct__k2r9zo = assemble$cell(box, transposed, item.ed_1);
      var r = _destruct__k2r9zo.x6();
      var c = _destruct__k2r9zo.y6();
      var tmp$ret$0 = new Placed(item.dd_1.yc_1, r, c, transposed ? 1 - item.fd_1 | 0 : item.fd_1);
      destination.f(tmp$ret$0);
    }
    var words = destination;
    var wheel = rng.od(root);
    var t = lex.rb(tier);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_indices_0(words);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var inductionVariable = tmp0.m7_1;
    var last = tmp0.n7_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = element;
        // Inline function 'kotlin.let' call
        var w = state.sc_1.m(i);
        var tmp0_0 = until(0, w.dd_1.yc_1.length);
        var tmp$ret$3;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp;
          if (isInterface(tmp0_0, Collection)) {
            tmp = tmp0_0.l();
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$3 = true;
            break $l$block_0;
          }
          var inductionVariable_0 = tmp0_0.m7_1;
          var last_0 = tmp0_0.n7_1;
          if (inductionVariable_0 <= last_0)
            do {
              var element_0 = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var it = element_0;
              if (!state.qd(w.pd(it))) {
                tmp$ret$3 = false;
                break $l$block_0;
              }
            }
             while (!(element_0 === last_0));
          tmp$ret$3 = true;
        }
        if (tmp$ret$3) {
          destination_0.f(element);
        }
      }
       while (!(element === last));
    var autoFound = destination_0;
    var d = lex.rd(wheel, words, autoFound, t.kb_1);
    return new Level(tier, wheel, root, words, emptyList(), autoFound, d, step, ops);
  }
  function generate$rootIndex(phaseSize, cycle, $tier, $salt, i) {
    var p = i % 5 | 0;
    var slot = (((i / 5 | 0) % phaseSize | 0) + cycle | 0) % phaseSize | 0;
    var phaseSeed = mix(longArrayOf([get_id($tier), fromInt(p)]));
    return imul(p, phaseSize) + permIndex(phaseSize, slot, equalsLong($salt, new Long(0, 0)) ? phaseSeed : mix(longArrayOf([phaseSeed, $salt]))) | 0;
  }
  function generate$deliver($tier, root, $lex, rules, $rootId, total, $onboarding, seed, goal, step) {
    var ops = new Ops();
    var rng = levelRng($tier, root, seed);
    var best = search($lex, rules, $rootId, rng, ops, goal);
    total._v = total._v + ops.nc_1 | 0;
    var tmp;
    if (best == null) {
      return null;
    } else {
      tmp = best;
    }
    var state = tmp.x6();
    if ($onboarding && !(goal == null) && obviousCoverage($lex, rules, root, state) < 1.0)
      return null;
    return assemble($lex, $tier, root, state, rng, step, total._v);
  }
  function assemble$cell(box, transposed, p) {
    var r = row(p) - box.hd_1 | 0;
    var c = col(p) - box.jd_1 | 0;
    return transposed ? new Cell(c, r) : new Cell(r, c);
  }
  function generate$lambda($lex, $tier, $pool, $index, $salt) {
    return function () {
      return generate($lex, $tier, $pool, $index, $salt);
    };
  }
  var properties_initialized_Generator_kt_8uf3hf;
  function _init_properties_Generator_kt__2nz9un() {
    if (!properties_initialized_Generator_kt_8uf3hf) {
      properties_initialized_Generator_kt_8uf3hf = true;
      var tmp = new Rules(numberRangeToNumber(5, 5), numberRangeToNumber(4, 7), 12000, 12000, 4, 1, 90000);
      var tmp_0 = new Rules(numberRangeToNumber(6, 6), numberRangeToNumber(6, 9), 15000, 8000, 3, 1, 120000);
      var tmp_1 = new Rules(numberRangeToNumber(6, 7), numberRangeToNumber(8, 11), 25000, 12000, 3, 1, 450000, true, VOID, VOID, VOID, 2, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 1, 1.0);
      var tmp0_wheel = numberRangeToNumber(7, 8);
      var tmp1_effective = numberRangeToNumber(10, 14);
      tiers = listOf_0([tmp, tmp_0, tmp_1, new Rules(tmp0_wheel, tmp1_effective, 40000, 20000, 0, 0, 600000, true, 10, 8, 4, 3, VOID, VOID, 32, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 2, 2.0)]);
      russianTiers = listOf_0([get_tiers().m(0).mc(numberRangeToNumber(5, 6), VOID, 17000, 17000), get_tiers().m(1).mc(VOID, VOID, 40000, 40000), get_tiers().m(2).mc(numberRangeToNumber(7, 8), VOID, 40000, 32000), get_tiers().m(3).mc(numberRangeToNumber(8, 8), VOID, 85000, 85000, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true)]);
    }
  }
  function get_suffixes() {
    _init_properties_Grid_kt__s3o6ca();
    return suffixes;
  }
  var suffixes;
  function get_doubled() {
    _init_properties_Grid_kt__s3o6ca();
    return doubled;
  }
  var doubled;
  function row(p) {
    _init_properties_Grid_kt__s3o6ca();
    return p / 32 | 0;
  }
  function col(p) {
    _init_properties_Grid_kt__s3o6ca();
    return p % 32 | 0;
  }
  function stride(dir) {
    _init_properties_Grid_kt__s3o6ca();
    return dir === 0 ? 1 : 32;
  }
  function bit(dir) {
    _init_properties_Grid_kt__s3o6ca();
    return 64 << dir;
  }
  function Candidate(id, text, key, log, order, count) {
    this.xc_1 = id;
    this.yc_1 = text;
    this.zc_1 = key;
    this.ad_1 = log;
    this.bd_1 = order;
    this.cd_1 = booleanArray(count);
  }
  function nearDuplicate(a, b) {
    _init_properties_Grid_kt__s3o6ca();
    var short = a.length <= b.length ? a : b;
    var long = a.length <= b.length ? b : a;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = short.length - 1 | 0;
    var prefix = Math.max(4, b_0);
    if (short.length >= prefix && regionMatches(short, 0, long, 0, prefix))
      return true;
    if (startsWith(long, short)) {
      var suffix = substring_0(long, short.length);
      var tmp;
      if (get_suffixes().f1(suffix)) {
        tmp = true;
      } else {
        var tmp_0;
        var tmp_1 = firstOrNull_0(suffix);
        if (equals(tmp_1 == null ? null : new Char(tmp_1), new Char(last_1(short)))) {
          tmp_0 = get_doubled().f1(drop_0(suffix, 1));
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      }
      if (tmp)
        return true;
    }
    var stem = dropLast(short, 1);
    return endsWith_0(short, _Char___init__impl__6a9atx(101)) && long === stem + 'ing' || (endsWith_0(short, _Char___init__impl__6a9atx(121)) && (long === stem + 'ies' || long === stem + 'ied'));
  }
  function Placement(word, start, dir) {
    this.dd_1 = word;
    this.ed_1 = start;
    this.fd_1 = dir;
  }
  protoOf(Placement).pd = function (i) {
    return this.ed_1 + imul(i, stride(this.fd_1)) | 0;
  };
  protoOf(Placement).x6 = function () {
    return this.dd_1;
  };
  protoOf(Placement).y6 = function () {
    return this.ed_1;
  };
  protoOf(Placement).ma = function () {
    return this.fd_1;
  };
  protoOf(Placement).toString = function () {
    return 'Placement(word=' + toString_1(this.dd_1) + ', start=' + this.ed_1 + ', dir=' + this.fd_1 + ')';
  };
  protoOf(Placement).hashCode = function () {
    var result = hashCode_0(this.dd_1);
    result = imul(result, 31) + this.ed_1 | 0;
    result = imul(result, 31) + this.fd_1 | 0;
    return result;
  };
  protoOf(Placement).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Placement))
      return false;
    if (!equals(this.dd_1, other.dd_1))
      return false;
    if (!(this.ed_1 === other.ed_1))
      return false;
    if (!(this.fd_1 === other.fd_1))
      return false;
    return true;
  };
  function Box(top, bottom, left, right) {
    this.hd_1 = top;
    this.id_1 = bottom;
    this.jd_1 = left;
    this.kd_1 = right;
  }
  protoOf(Box).ld = function () {
    return (this.id_1 - this.hd_1 | 0) + 1 | 0;
  };
  protoOf(Box).md = function () {
    return (this.kd_1 - this.jd_1 | 0) + 1 | 0;
  };
  protoOf(Box).sd = function (start, length, dir) {
    var r = row(start);
    var c = col(start);
    // Inline function 'kotlin.comparisons.minOf' call
    var a = this.hd_1;
    var tmp = Math.min(a, r);
    var tmp0 = this.id_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = r + imul(length - 1 | 0, dir) | 0;
    var tmp_0 = Math.max(tmp0, b);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = this.jd_1;
    var tmp_1 = Math.min(a_0, c);
    var tmp0_0 = this.kd_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = c + imul(length - 1 | 0, 1 - dir | 0) | 0;
    var tmp$ret$3 = Math.max(tmp0_0, b_0);
    return new Box(tmp, tmp_0, tmp_1, tmp$ret$3);
  };
  protoOf(Box).toString = function () {
    return 'Box(top=' + this.hd_1 + ', bottom=' + this.id_1 + ', left=' + this.jd_1 + ', right=' + this.kd_1 + ')';
  };
  protoOf(Box).hashCode = function () {
    var result = this.hd_1;
    result = imul(result, 31) + this.id_1 | 0;
    result = imul(result, 31) + this.jd_1 | 0;
    result = imul(result, 31) + this.kd_1 | 0;
    return result;
  };
  protoOf(Box).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Box))
      return false;
    if (!(this.hd_1 === other.hd_1))
      return false;
    if (!(this.id_1 === other.id_1))
      return false;
    if (!(this.jd_1 === other.jd_1))
      return false;
    if (!(this.kd_1 === other.kd_1))
      return false;
    return true;
  };
  function State(alphabet, cells, positions, words, size, box, duplicates, short) {
    cells = cells === VOID ? new Int8Array(1024) : cells;
    positions = positions === VOID ? new Int32Array(80) : positions;
    words = words === VOID ? ArrayList_init_$Create$() : words;
    size = size === VOID ? 0 : size;
    box = box === VOID ? new Box(row(528), row(528), col(528), col(528)) : box;
    duplicates = duplicates === VOID ? 0 : duplicates;
    short = short === VOID ? 0 : short;
    this.pc_1 = alphabet;
    this.qc_1 = cells;
    this.rc_1 = positions;
    this.sc_1 = words;
    this.tc_1 = size;
    this.uc_1 = box;
    this.vc_1 = duplicates;
    this.wc_1 = short;
  }
  protoOf(State).td = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this.qc_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = this.rc_1.slice();
    return new State(this.pc_1, tmp, tmp$ret$3, ArrayList_init_$Create$_1(this.sc_1), this.tc_1, this.uc_1, this.vc_1, this.wc_1);
  };
  protoOf(State).qd = function (p) {
    return (this.qc_1[p] & 192) === 192;
  };
  protoOf(State).ud = function (placement) {
    var word = placement.x6();
    var start = placement.y6();
    var dir = placement.ma();
    var _iterator__ex2g4s = this.sc_1.h();
    while (_iterator__ex2g4s.i()) {
      var other = _iterator__ex2g4s.j();
      if (word.cd_1[other.dd_1.bd_1]) {
        this.vc_1 = this.vc_1 + 1 | 0;
      }
    }
    this.sc_1.f(placement);
    if (word.yc_1.length === 3) {
      this.wc_1 = this.wc_1 + 1 | 0;
    }
    var inductionVariable = 0;
    var last = charSequenceLength(word.yc_1) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = placement.pd(i);
        if (this.qc_1[p] === 0) {
          var _unary__edvuaz = this.tc_1;
          this.tc_1 = _unary__edvuaz + 1 | 0;
          this.rc_1[_unary__edvuaz] = p;
        }
        this.qc_1[p] = toByte(this.qc_1[p] | (this.pc_1.vd(charCodeAt(word.yc_1, i)) + 1 | 0) | bit(dir));
      }
       while (inductionVariable <= last);
    this.uc_1 = this.uc_1.sd(start, word.yc_1.length, dir);
  };
  protoOf(State).wd = function (word, rules) {
    var family = 0;
    var pairs = this.vc_1;
    var _iterator__ex2g4s = this.sc_1.h();
    while (_iterator__ex2g4s.i()) {
      var other = _iterator__ex2g4s.j();
      if (other.dd_1 === word)
        return false;
      var tmp;
      if (other.dd_1.zc_1 === word.zc_1) {
        family = family + 1 | 0;
        tmp = family >= rules.bb_1;
      } else {
        tmp = false;
      }
      if (tmp)
        return false;
      var tmp_0;
      if (word.cd_1[other.dd_1.bd_1]) {
        pairs = pairs + 1 | 0;
        tmp_0 = pairs > rules.ta_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0)
        return false;
    }
    return pairs <= rules.ta_1;
  };
  protoOf(State).xd = function () {
    var crosses = 0;
    var blocks = 0;
    var inductionVariable = 0;
    var last = this.tc_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = this.rc_1[i];
        if (this.qd(p)) {
          crosses = crosses + 1 | 0;
        }
        if (!(this.qc_1[p + 1 | 0] === 0) && !(this.qc_1[p + 32 | 0] === 0) && !(this.qc_1[(p + 32 | 0) + 1 | 0] === 0)) {
          blocks = blocks + 1 | 0;
        }
      }
       while (inductionVariable < last);
    var full = 0;
    var hanging = 0;
    var leaves = 0;
    var short = 0;
    var length = 0;
    var log = 0;
    var family = 0;
    var elbows = 0;
    var ends = new Int32Array(imul(this.sc_1.k(), 2));
    var iterator = this.sc_1.h();
    var index = 0;
    while (iterator.i()) {
      var i_0 = index;
      index = index + 1 | 0;
      var w = iterator.j();
      var n = w.dd_1.yc_1.length;
      var last_0 = w.pd(n - 1 | 0);
      var firstCrossed = this.qd(w.ed_1);
      var lastCrossed = this.qd(last_0);
      var crossings = 0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < n)
        do {
          var j = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (this.qd(w.pd(j))) {
            crossings = crossings + 1 | 0;
          }
        }
         while (inductionVariable_0 < n);
      if (crossings === n) {
        full = full + 1 | 0;
      } else if (n === 3) {
        short = short + 1 | 0;
      }
      if (crossings === 1) {
        if (firstCrossed || lastCrossed) {
          hanging = hanging + 1 | 0;
        }
        if (n >= 4) {
          leaves = leaves + 1 | 0;
        }
      }
      var relatives = 1;
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < i_0)
        do {
          var j_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (this.sc_1.m(j_0).dd_1.zc_1 === w.dd_1.zc_1) {
            relatives = relatives + 1 | 0;
          }
          if (firstCrossed && (ends[imul(2, j_0)] === w.ed_1 || ends[imul(2, j_0) + 1 | 0] === w.ed_1)) {
            elbows = elbows + 1 | 0;
          }
          if (lastCrossed && (ends[imul(2, j_0)] === last_0 || ends[imul(2, j_0) + 1 | 0] === last_0)) {
            elbows = elbows + 1 | 0;
          }
        }
         while (inductionVariable_1 < i_0);
      ends[imul(2, i_0)] = w.ed_1;
      ends[imul(2, i_0) + 1 | 0] = last_0;
      var tmp0 = family;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = relatives;
      family = Math.max(tmp0, b);
      length = length + n | 0;
      log = log + w.dd_1.ad_1 | 0;
    }
    var n_0 = this.sc_1.k();
    return new Metrics(n_0, full, blocks, ((crosses - n_0 | 0) + 1 | 0) - blocks | 0, hanging, leaves, short, family, this.vc_1, crosses === 0 ? 1.0 : elbows / crosses, this.tc_1 / imul(this.uc_1.ld(), this.uc_1.md()), 2.0 * crosses / n_0, length / n_0, log / imul(20, n_0));
  };
  function Fit(crossings, incidental, box) {
    this.yd_1 = crossings;
    this.zd_1 = incidental;
    this.ae_1 = box;
  }
  protoOf(Fit).toString = function () {
    return 'Fit(crossings=' + this.yd_1 + ', incidental=' + toString_1(this.zd_1) + ', box=' + this.ae_1.toString() + ')';
  };
  protoOf(Fit).hashCode = function () {
    var result = this.yd_1;
    result = imul(result, 31) + hashCode_0(this.zd_1) | 0;
    result = imul(result, 31) + this.ae_1.hashCode() | 0;
    return result;
  };
  protoOf(Fit).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Fit))
      return false;
    if (!(this.yd_1 === other.yd_1))
      return false;
    if (!equals(this.zd_1, other.zd_1))
      return false;
    if (!this.ae_1.equals(other.ae_1))
      return false;
    return true;
  };
  function check(st, word, start, dir, rules, pool, ops) {
    _init_properties_Grid_kt__s3o6ca();
    ops.nc_1 = ops.nc_1 + 1 | 0;
    var along = stride(dir);
    var side = stride(1 - dir | 0);
    var n = word.yc_1.length;
    var box = st.uc_1.sd(start, n, dir);
    var tmp;
    if (rules.gb_1) {
      tmp = box.md() > rules.wa_1 || box.ld() > rules.xa_1;
    } else {
      var tmp_0;
      var tmp0 = box.ld();
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = box.md();
      if (Math.max(tmp0, b) > rules.wa_1) {
        tmp_0 = true;
      } else {
        var tmp0_0 = box.ld();
        // Inline function 'kotlin.comparisons.minOf' call
        var b_0 = box.md();
        tmp_0 = Math.min(tmp0_0, b_0) > rules.xa_1;
      }
      tmp = tmp_0;
    }
    if (tmp)
      return null;
    var cells = st.qc_1;
    if (!(cells[start - along | 0] === 0) || !(cells[start + imul(along, n) | 0] === 0))
      return null;
    var crossings = 0;
    var incidental = null;
    var inductionVariable = 0;
    if (inductionVariable < n)
      $l$loop_0: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = start + imul(along, i) | 0;
        var old = cells[p];
        var letter = charCodeAt(word.yc_1, i);
        if (!(old === 0)) {
          if (!((old & 63) === (st.pc_1.vd(letter) + 1 | 0)) || !((old & bit(dir)) === 0))
            return null;
          crossings = crossings + 1 | 0;
          continue $l$loop_0;
        }
        if (cells[p - side | 0] === 0 && cells[p + side | 0] === 0)
          continue $l$loop_0;
        if (!rules.va_1)
          return null;
        var top = p;
        while (!(cells[top - side | 0] === 0))
          top = top - side | 0;
        var run = StringBuilder_init_$Create$_0();
        var q = top;
        while (q === p || !(cells[q] === 0)) {
          if (!((cells[q] & bit(1 - dir | 0)) === 0))
            return null;
          run.u5(q === p ? letter : charCodeAt(st.pc_1.ka_1, (cells[q] & 63) - 1 | 0));
          q = q + side | 0;
        }
        ops.nc_1 = ops.nc_1 + run.a() | 0;
        var tmp0_elvis_lhs = pool.l1(run.toString());
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var extra = tmp_1;
        var tmp_2;
        var tmp_3;
        if (extra === word) {
          tmp_3 = true;
        } else {
          var tmp0_1 = st.sc_1;
          var tmp$ret$2;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_4;
            if (isInterface(tmp0_1, Collection)) {
              tmp_4 = tmp0_1.l();
            } else {
              tmp_4 = false;
            }
            if (tmp_4) {
              tmp$ret$2 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s = tmp0_1.h();
            while (_iterator__ex2g4s.i()) {
              var element = _iterator__ex2g4s.j();
              if (element.dd_1 === extra) {
                tmp$ret$2 = true;
                break $l$block_0;
              }
            }
            tmp$ret$2 = false;
          }
          tmp_3 = tmp$ret$2;
        }
        if (tmp_3) {
          tmp_2 = true;
        } else {
          var tmp1_safe_receiver = incidental;
          var tmp_5;
          if (tmp1_safe_receiver == null) {
            tmp_5 = null;
          } else {
            var tmp$ret$4;
            $l$block_2: {
              // Inline function 'kotlin.collections.any' call
              var tmp_6;
              if (isInterface(tmp1_safe_receiver, Collection)) {
                tmp_6 = tmp1_safe_receiver.l();
              } else {
                tmp_6 = false;
              }
              if (tmp_6) {
                tmp$ret$4 = false;
                break $l$block_2;
              }
              var _iterator__ex2g4s_0 = tmp1_safe_receiver.h();
              while (_iterator__ex2g4s_0.i()) {
                var element_0 = _iterator__ex2g4s_0.j();
                if (element_0.dd_1 === extra) {
                  tmp$ret$4 = true;
                  break $l$block_2;
                }
              }
              tmp$ret$4 = false;
            }
            tmp_5 = tmp$ret$4;
          }
          tmp_2 = tmp_5 === true;
        }
        if (tmp_2)
          return null;
        if (incidental == null)
          incidental = ArrayList_init_$Create$();
        incidental.f(new Placement(extra, top, 1 - dir | 0));
      }
       while (inductionVariable < n);
    if (crossings === 0 || crossings === n)
      return null;
    var tmp_7 = crossings;
    var tmp2_elvis_lhs = incidental;
    return new Fit(tmp_7, tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs, box);
  }
  function Metrics(n, full, blocks, loops, hanging, leaves, short, family, duplicates, elbow, fill, cpw, meanLen, lrank) {
    this.be_1 = n;
    this.ce_1 = full;
    this.de_1 = blocks;
    this.ee_1 = loops;
    this.fe_1 = hanging;
    this.ge_1 = leaves;
    this.he_1 = short;
    this.ie_1 = family;
    this.je_1 = duplicates;
    this.ke_1 = elbow;
    this.le_1 = fill;
    this.me_1 = cpw;
    this.ne_1 = meanLen;
    this.oe_1 = lrank;
  }
  protoOf(Metrics).pe = function () {
    return this.be_1 - this.ce_1 | 0;
  };
  protoOf(Metrics).qe = function () {
    // Inline function 'kotlin.comparisons.minOf' call
    var a = this.me_1;
    var tmp = 3 * Math.min(a, 3.0);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = this.ee_1;
    var tmp$ret$1 = Math.min(a_0, 4);
    return tmp + imul(2, tmp$ret$1) / 4.0 + 3 * this.le_1 + (this.ne_1 - 3) - 3 * this.ke_1 - 1.5 * this.ge_1 / this.be_1;
  };
  protoOf(Metrics).re = function (rules) {
    var tmp;
    var tmp_0;
    var tmp_1;
    var tmp_2;
    var tmp_3;
    var tmp_4;
    var tmp_5;
    var progression = rules.pa_1;
    var containsLower = progression.m7_1;
    var containsUpper = progression.n7_1;
    var containsArg = this.pe();
    if (containsLower <= containsArg ? containsArg <= containsUpper : false) {
      tmp_5 = this.fe_1 === 0;
    } else {
      tmp_5 = false;
    }
    if (tmp_5) {
      tmp_4 = !rules.va_1 || this.de_1 >= 1;
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      tmp_3 = this.ke_1 <= rules.hb_1 + 1.0E-9;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      tmp_2 = this.ce_1 <= rules.za_1;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp_1 = this.he_1 <= rules.sa_1;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = this.ie_1 <= rules.bb_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = this.je_1 <= rules.ta_1;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Metrics).toString = function () {
    return 'Metrics(n=' + this.be_1 + ', full=' + this.ce_1 + ', blocks=' + this.de_1 + ', loops=' + this.ee_1 + ', hanging=' + this.fe_1 + ', leaves=' + this.ge_1 + ', short=' + this.he_1 + ', family=' + this.ie_1 + ', duplicates=' + this.je_1 + ', elbow=' + this.ke_1 + ', fill=' + this.le_1 + ', cpw=' + this.me_1 + ', meanLen=' + this.ne_1 + ', lrank=' + this.oe_1 + ')';
  };
  protoOf(Metrics).hashCode = function () {
    var result = this.be_1;
    result = imul(result, 31) + this.ce_1 | 0;
    result = imul(result, 31) + this.de_1 | 0;
    result = imul(result, 31) + this.ee_1 | 0;
    result = imul(result, 31) + this.fe_1 | 0;
    result = imul(result, 31) + this.ge_1 | 0;
    result = imul(result, 31) + this.he_1 | 0;
    result = imul(result, 31) + this.ie_1 | 0;
    result = imul(result, 31) + this.je_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.ke_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.le_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.me_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ne_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.oe_1) | 0;
    return result;
  };
  protoOf(Metrics).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Metrics))
      return false;
    if (!(this.be_1 === other.be_1))
      return false;
    if (!(this.ce_1 === other.ce_1))
      return false;
    if (!(this.de_1 === other.de_1))
      return false;
    if (!(this.ee_1 === other.ee_1))
      return false;
    if (!(this.fe_1 === other.fe_1))
      return false;
    if (!(this.ge_1 === other.ge_1))
      return false;
    if (!(this.he_1 === other.he_1))
      return false;
    if (!(this.ie_1 === other.ie_1))
      return false;
    if (!(this.je_1 === other.je_1))
      return false;
    if (!equals(this.ke_1, other.ke_1))
      return false;
    if (!equals(this.le_1, other.le_1))
      return false;
    if (!equals(this.me_1, other.me_1))
      return false;
    if (!equals(this.ne_1, other.ne_1))
      return false;
    if (!equals(this.oe_1, other.oe_1))
      return false;
    return true;
  };
  function rebuild(placements, alphabet) {
    _init_properties_Grid_kt__s3o6ca();
    var first_0 = first(placements).ed_1;
    // Inline function 'kotlin.apply' call
    var this_0 = new State(alphabet, VOID, VOID, VOID, VOID, new Box(row(first_0), row(first_0), col(first_0), col(first_0)));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = placements.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      this_0.ud(element);
    }
    return this_0;
  }
  function stripHangs(initial) {
    _init_properties_Grid_kt__s3o6ca();
    var state = initial;
    while (true) {
      var tmp0 = until(1, state.sc_1.k());
      var tmp$ret$6;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.m7_1;
        var last = tmp0.n7_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var i = element;
            var w = state.sc_1.m(i);
            // Inline function 'com.miklushov.wordwisp.engine.hangs' call
            var length = w.dd_1.yc_1.length;
            var tmp;
            var tmp_0;
            if (state.qd(w.pd(0))) {
              tmp_0 = true;
            } else {
              var it = length - 1 | 0;
              tmp_0 = state.qd(w.pd(it));
            }
            if (tmp_0) {
              var tmp0_0 = until(0, length);
              var tmp$ret$2;
              $l$block: {
                // Inline function 'kotlin.collections.count' call
                var tmp_1;
                if (isInterface(tmp0_0, Collection)) {
                  tmp_1 = tmp0_0.l();
                } else {
                  tmp_1 = false;
                }
                if (tmp_1) {
                  tmp$ret$2 = 0;
                  break $l$block;
                }
                var count = 0;
                var inductionVariable_0 = tmp0_0.m7_1;
                var last_0 = tmp0_0.n7_1;
                if (inductionVariable_0 <= last_0)
                  do {
                    var element_0 = inductionVariable_0;
                    inductionVariable_0 = inductionVariable_0 + 1 | 0;
                    var it_0 = element_0;
                    if (state.qd(w.pd(it_0))) {
                      count = count + 1 | 0;
                      checkCountOverflow(count);
                    }
                  }
                   while (!(element_0 === last_0));
                tmp$ret$2 = count;
              }
              tmp = tmp$ret$2 === 1;
            } else {
              tmp = false;
            }
            if (tmp) {
              tmp$ret$6 = element;
              break $l$block_0;
            }
          }
           while (!(element === last));
        tmp$ret$6 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$6;
      var tmp_2;
      if (tmp0_elvis_lhs == null) {
        return state;
      } else {
        tmp_2 = tmp0_elvis_lhs;
      }
      var drop = tmp_2;
      // Inline function 'kotlin.collections.filterIndexed' call
      var tmp0_1 = state.sc_1;
      // Inline function 'kotlin.collections.filterIndexedTo' call
      var destination = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s = tmp0_1.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        if (!(checkIndexOverflow(_unary__edvuaz) === drop)) {
          destination.f(item);
        }
      }
      state = rebuild(destination, state.pc_1);
    }
  }
  var properties_initialized_Grid_kt_7qunnc;
  function _init_properties_Grid_kt__s3o6ca() {
    if (!properties_initialized_Grid_kt_7qunnc) {
      properties_initialized_Grid_kt_7qunnc = true;
      suffixes = setOf_0(['s', 'es', 'ed', 'd', 'ing', 'er', 'r', 'ers', 'ly', 'y']);
      doubled = setOf_0(['ed', 'ing', 'er']);
    }
  }
  function get_logThresholds() {
    _init_properties_Lexicon_kt__23n1ui();
    return logThresholds;
  }
  var logThresholds;
  function logRank(rank) {
    _init_properties_Lexicon_kt__23n1ui();
    var low = 0;
    var high = get_logThresholds().length;
    while (low < high) {
      var mid = (low + high | 0) / 2 | 0;
      if (get_logThresholds()[mid] <= rank)
        low = mid + 1 | 0;
      else
        high = mid;
    }
    return low;
  }
  var Alphabet_ENGLISH_instance;
  var Alphabet_RUSSIAN_instance;
  var Alphabet_RUSSIAN_YO_instance;
  var Alphabet_entriesInitialized;
  function Alphabet_initEntries() {
    if (Alphabet_entriesInitialized)
      return Unit_instance;
    Alphabet_entriesInitialized = true;
    Alphabet_ENGLISH_instance = new Alphabet('ENGLISH', 0, joinToString_0(Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(97), _Char___init__impl__6a9atx(122)), ''));
    Alphabet_RUSSIAN_instance = new Alphabet('RUSSIAN', 1, joinToString_0(Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(1072), _Char___init__impl__6a9atx(1103)), ''));
    Alphabet_RUSSIAN_YO_instance = new Alphabet('RUSSIAN_YO', 2, joinToString_0(Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(1072), _Char___init__impl__6a9atx(1103)), '') + toString(_Char___init__impl__6a9atx(1105)));
  }
  function Alphabet(name, ordinal, letters) {
    Enum.call(this, name, ordinal);
    this.ka_1 = letters;
    this.la_1 = this.ka_1.length;
  }
  protoOf(Alphabet).ic = function () {
    return !this.equals(Alphabet_ENGLISH_getInstance());
  };
  protoOf(Alphabet).vd = function (letter) {
    return letter === _Char___init__impl__6a9atx(1105) ? 32 : Char__minus_impl_a2frrh(letter, charCodeAt(this.ka_1, 0));
  };
  protoOf(Alphabet).se = function (word) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.let' call
    var it = word.toLowerCase();
    return this.equals(Alphabet_RUSSIAN_getInstance()) ? replace(it, _Char___init__impl__6a9atx(1105), _Char___init__impl__6a9atx(1077)) : it;
  };
  function letterKey(word) {
    _init_properties_Lexicon_kt__23n1ui();
    // Inline function 'kotlin.apply' call
    var this_0 = toCharArray(word);
    sort(this_0);
    return concatToString(this_0);
  }
  function subKeys(letters, minLen) {
    _init_properties_Lexicon_kt__23n1ui();
    var sorted = letterKey(letters);
    var buffer = charArray(sorted.length);
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    subKeys$_anonymous_$visit_k1a0u4(sorted, minLen, this_0, buffer, 0, 0);
    return this_0.f3();
  }
  function canSpell(word, wheel) {
    _init_properties_Lexicon_kt__23n1ui();
    var tmp;
    if (word.length <= wheel.length) {
      var tmp$ret$5;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(word)) {
          var element = charSequenceGet(word, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.text.count' call
          var count = 0;
          var inductionVariable_0 = 0;
          while (inductionVariable_0 < charSequenceLength(word)) {
            var element_0 = charSequenceGet(word, inductionVariable_0);
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (element_0 === element) {
              count = count + 1 | 0;
            }
          }
          var tmp_0 = count;
          // Inline function 'kotlin.text.count' call
          var count_0 = 0;
          var inductionVariable_1 = 0;
          while (inductionVariable_1 < charSequenceLength(wheel)) {
            var element_1 = charSequenceGet(wheel, inductionVariable_1);
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (element_1 === element) {
              count_0 = count_0 + 1 | 0;
            }
          }
          if (!(tmp_0 <= count_0)) {
            tmp$ret$5 = false;
            break $l$block;
          }
        }
        tmp$ret$5 = true;
      }
      tmp = tmp$ret$5;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function _get_bonusByKey__7gfsvy($this) {
    var tmp0 = $this.fa_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('bonusByKey', 1, tmp, Lexicon$_get_bonusByKey_$ref_tg06hv(), null);
    return tmp0.i1();
  }
  function _get_chaosByKey__buxnx9($this) {
    var tmp0 = $this.ga_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('chaosByKey', 1, tmp, Lexicon$_get_chaosByKey_$ref_x9777i(), null);
    return tmp0.i1();
  }
  function respell($this, fewer) {
    var inductionVariable = 0;
    var last = fewer.length;
    while (inductionVariable < last) {
      var row = fewer[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!$this.sb(row, 8)) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message));
      }
      $this.ba_1[row] = toByte($this.ba_1[row] - 8 | 0);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = $this.y9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable_0 = 0;
    var last_0 = this_0.length;
    while (inductionVariable_0 < last_0) {
      var item = this_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp$ret$3 = $this.te(item);
      destination.f(tmp$ret$3);
    }
    var spelled = destination;
    // Inline function 'kotlin.collections.sortedBy' call
    var this_1 = get_indices($this.y9_1);
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = Lexicon$respell$lambda(spelled);
    var tmp$ret$6 = new sam$kotlin_Comparator$0_0(tmp);
    var order = sortedWith(this_1, tmp$ret$6);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = $this.z9_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$11 = $this.ca_1.slice();
    var old = listOf_0([tmp_0, tmp$ret$11]);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = $this.aa_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$15 = $this.ba_1.slice();
    var bytes = listOf_0([tmp_1, tmp$ret$15]);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = order.h();
    while (_iterator__ex2g4s.i()) {
      var item_0 = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var to = checkIndexOverflow(_unary__edvuaz);
      $this.y9_1[to] = spelled.m(item_0);
      $this.z9_1[to] = old.m(0)[item_0];
      $this.ca_1[to] = old.m(1)[item_0];
      $this.aa_1[to] = bytes.m(0)[item_0];
      $this.ba_1[to] = bytes.m(1)[item_0];
    }
  }
  function index($this, flag) {
    var groups = LinkedHashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.y9_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var id = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.sb(id, flag)) {
          var tmp;
          // Inline function 'kotlin.text.isEmpty' call
          var this_0 = $this.da_1[id];
          if (charSequenceLength(this_0) === 0) {
            tmp = letterKey($this.y9_1[id]);
          } else {
            tmp = $this.da_1[id];
          }
          var key = tmp;
          // Inline function 'kotlin.collections.getOrPut' call
          var value = groups.l1(key);
          var tmp_0;
          if (value == null) {
            var answer = ArrayList_init_$Create$();
            groups.c2(key, answer);
            tmp_0 = answer;
          } else {
            tmp_0 = value;
          }
          tmp_0.f(id);
        }
      }
       while (inductionVariable <= last);
    // Inline function 'kotlin.collections.mapValues' call
    // Inline function 'kotlin.collections.mapValuesTo' call
    var destination = LinkedHashMap_init_$Create$_0(mapCapacity(groups.k()));
    // Inline function 'kotlin.collections.associateByTo' call
    var _iterator__ex2g4s = groups.n1().h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp_1 = element.h1();
      // Inline function 'kotlin.collections.component2' call
      var ids = element.i1();
      var tmp$ret$5 = toIntArray(ids);
      destination.c2(tmp_1, tmp$ret$5);
    }
    return destination;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.ue_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).l6 = function (a, b) {
    return this.ue_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).y1 = function () {
    return this.ue_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function effort$order(this$0, $primary, id) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = this$0.hc(id, $primary);
    var tmp;
    if (this_0 > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    // Inline function 'kotlin.Long.plus' call
    var this_1 = shiftLeft(fromInt(tmp0_elvis_lhs == null ? 16777216 : tmp0_elvis_lhs), 24);
    return add(this_1, fromInt(id));
  }
  function inflected$hasRank(this$0, word) {
    // Inline function 'kotlin.let' call
    var it = this$0.ve(word);
    return it >= 0 && this$0.z9_1[it] > 0;
  }
  function Lexicon$bonusByKey$delegate$lambda(this$0) {
    return function () {
      return index(this$0, 2);
    };
  }
  function Lexicon$_get_bonusByKey_$ref_tg06hv() {
    return function (p0) {
      return _get_bonusByKey__7gfsvy(p0);
    };
  }
  function Lexicon$chaosByKey$delegate$lambda(this$0) {
    return function () {
      return index(this$0, 5);
    };
  }
  function Lexicon$_get_chaosByKey_$ref_x9777i() {
    return function (p0) {
      return _get_chaosByKey__buxnx9(p0);
    };
  }
  function Lexicon$respell$lambda($spelled) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = $spelled.m(a);
      var tmp$ret$1 = $spelled.m(b);
      return compareValues(tmp, tmp$ret$1);
    };
  }
  function Lexicon(asset, yo) {
    yo = yo === VOID ? null : yo;
    var tmp = this;
    var tmp_0;
    var tmp0_safe_receiver = getOrNull(asset, 3);
    var tmp_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver;
    // Inline function 'kotlin.code' call
    var this_0 = _Char___init__impl__6a9atx(82);
    var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
    if (!(tmp_1 === toByte(tmp$ret$0))) {
      tmp_0 = Alphabet_ENGLISH_getInstance();
    } else {
      if (yo == null) {
        tmp_0 = Alphabet_RUSSIAN_getInstance();
      } else {
        tmp_0 = Alphabet_RUSSIAN_YO_getInstance();
      }
    }
    tmp.w9_1 = tmp_0;
    var tmp_2 = this;
    tmp_2.fa_1 = lazy(Lexicon$bonusByKey$delegate$lambda(this));
    var tmp_3 = this;
    tmp_3.ga_1 = lazy(Lexicon$chaosByKey$delegate$lambda(this));
    var input = readAsset(asset, this.w9_1.ic() ? 'WWLR' : 'WWLX');
    var size = u24(input);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(size <= (input.h9() / 8 | 0))) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.z9_1 = new Int32Array(size);
    this.aa_1 = new Int8Array(size);
    this.ba_1 = new Int8Array(size);
    this.ca_1 = new Int32Array(size);
    var previous = {_v: ''};
    var tmp_4 = this;
    var tmp_5 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_6 = Array(size);
    while (tmp_5 < size) {
      var tmp_7 = tmp_5;
      var prefix = input.j9();
      var suffix = input.j9();
      var tmp_8;
      if (prefix <= previous._v.length && suffix > 0) {
        var containsArg = prefix + suffix | 0;
        tmp_8 = 3 <= containsArg ? containsArg <= 8 : false;
      } else {
        tmp_8 = false;
      }
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!tmp_8) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
      }
      var word = take_0(previous._v, prefix) + letters(input, suffix, this.w9_1);
      var tmp_9;
      if (compareTo(word, previous._v) > 0) {
        var tmp$ret$9;
        $l$block: {
          // Inline function 'kotlin.text.all' call
          var inductionVariable = 0;
          while (inductionVariable < charSequenceLength(word)) {
            var element = charSequenceGet(word, inductionVariable);
            inductionVariable = inductionVariable + 1 | 0;
            if (!contains_0(this.w9_1.ka_1, element)) {
              tmp$ret$9 = false;
              break $l$block;
            }
          }
          tmp$ret$9 = true;
        }
        tmp_9 = tmp$ret$9;
      } else {
        tmp_9 = false;
      }
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!tmp_9) {
        var message_1 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
      }
      this.z9_1[tmp_7] = u24(input);
      this.ca_1[tmp_7] = logRank(this.z9_1[tmp_7]);
      this.aa_1[tmp_7] = input.i9();
      this.ba_1[tmp_7] = input.i9();
      var containsArg_0 = this.ba_1[tmp_7];
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(1 <= containsArg_0 ? containsArg_0 <= 63 : false)) {
        var message_2 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_2));
      }
      previous._v = word;
      tmp_6[tmp_7] = word;
      tmp_5 = tmp_5 + 1 | 0;
    }
    tmp_4.y9_1 = tmp_6;
    var tmp_10;
    if (yo == null) {
      tmp_10 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_10 = new YoSpellings(readAsset(yo, 'WWYO'));
    }
    var spellings = tmp_10;
    this.x9_1 = this.w9_1.ic() ? new BonusForms(input, spellings) : null;
    expectEnd(input);
    if (!(spellings == null)) {
      respell(this, spellings.dc_1);
    }
    var tmp_11 = this;
    var tmp_12 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_13 = Array(size);
    while (tmp_12 < size) {
      var tmp_14 = tmp_12;
      tmp_13[tmp_14] = this.sb(tmp_14, 5) ? letterKey(this.y9_1[tmp_14]) : '';
      tmp_12 = tmp_12 + 1 | 0;
    }
    tmp_11.da_1 = tmp_13;
    this.ea_1 = index(this, 1);
  }
  protoOf(Lexicon).gd = function (tier, chaotic) {
    return rulesFor(tier, this.w9_1).mc(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, chaotic);
  };
  protoOf(Lexicon).rb = function (tier, chaotic, $super) {
    chaotic = chaotic === VOID ? false : chaotic;
    return $super === VOID ? this.gd(tier, chaotic) : $super.gd.call(this, tier, chaotic);
  };
  protoOf(Lexicon).te = function (folded) {
    var tmp0_safe_receiver = this.x9_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ac(folded);
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : firstOrNull(tmp1_safe_receiver);
    return tmp2_elvis_lhs == null ? folded : tmp2_elvis_lhs;
  };
  protoOf(Lexicon).ve = function (word) {
    return binarySearch_0(this.y9_1, word);
  };
  protoOf(Lexicon).sb = function (id, flag) {
    return (0 <= id ? id <= (this.ba_1.length - 1 | 0) : false) && !((this.ba_1[id] & flag) === 0);
  };
  protoOf(Lexicon).we = function (chaotic) {
    return chaotic ? _get_chaosByKey__buxnx9(this) : this.ea_1;
  };
  protoOf(Lexicon).jc = function (id) {
    return !this.sb(id, 16) || this.sb(id, 32);
  };
  protoOf(Lexicon).xe = function (letters, minLen, index) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s = subKeys(letters, minLen).h();
    while (_iterator__ex2g4s.i()) {
      var key = _iterator__ex2g4s.j();
      var tmp0_safe_receiver = index.l1(key);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.collections.forEach' call
        var inductionVariable = 0;
        var last = tmp0_safe_receiver.length;
        while (inductionVariable < last) {
          var element = tmp0_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          this_0.f(element);
        }
      }
    }
    return this_0.f3();
  };
  protoOf(Lexicon).oc = function (letters, minLen, index, $super) {
    minLen = minLen === VOID ? 3 : minLen;
    index = index === VOID ? this.ea_1 : index;
    return $super === VOID ? this.xe(letters, minLen, index) : $super.xe.call(this, letters, minLen, index);
  };
  protoOf(Lexicon).hc = function (id, primary) {
    if (!this.w9_1.ic())
      return this.z9_1[id];
    var delta = this.aa_1[id];
    if (delta === 127)
      return primary ? this.z9_1[id] : 0;
    return this.z9_1[id] + (primary ? delta : 0) | 0;
  };
  protoOf(Lexicon).rd = function (wheel, placed, autoFound, primary) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(placed, 10));
    var _iterator__ex2g4s = placed.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var tmp$ret$0 = this.ve(item.z8_1);
      destination.f(tmp$ret$0);
    }
    var ids = destination;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(autoFound, 10));
    var _iterator__ex2g4s_0 = autoFound.h();
    while (_iterator__ex2g4s_0.i()) {
      var item_0 = _iterator__ex2g4s_0.j();
      var tmp$ret$3 = ids.m(item_0);
      destination_0.f(tmp$ret$3);
    }
    var automatic = toSet_1(destination_0);
    // Inline function 'kotlin.collections.filterNot' call
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = ids.h();
    while (_iterator__ex2g4s_1.i()) {
      var element = _iterator__ex2g4s_1.j();
      if (!automatic.f1(element)) {
        destination_1.f(element);
      }
    }
    var required = destination_1;
    var rarest = longArray(wheel.length + 1 | 0);
    var _iterator__ex2g4s_2 = required.h();
    while (_iterator__ex2g4s_2.i()) {
      var id = _iterator__ex2g4s_2.j();
      var length = this.y9_1[id].length;
      var tmp0 = rarest[length];
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = effort$order(this, primary, id);
      rarest[length] = compare(tmp0, b) >= 0 ? tmp0 : b;
    }
    var listed = this.x9_1 == null ? _get_bonusByKey__7gfsvy(this) : this.ea_1;
    var tmp$ret$10;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(required, Collection)) {
        tmp = required.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$10 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s_3 = required.h();
      while (_iterator__ex2g4s_3.i()) {
        var element_0 = _iterator__ex2g4s_3.j();
        if (!this.sb(element_0, 2)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$10 = count;
    }
    var tmp_0 = tmp$ret$10;
    var tmp0_0 = this.oc(wheel, VOID, listed);
    var tmp$ret$12;
    $l$block_0: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(tmp0_0, Collection)) {
        tmp_1 = tmp0_0.l();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$12 = 0;
        break $l$block_0;
      }
      var count_0 = 0;
      var _iterator__ex2g4s_4 = tmp0_0.h();
      while (_iterator__ex2g4s_4.i()) {
        var element_1 = _iterator__ex2g4s_4.j();
        if (!automatic.f1(element_1) && compare(effort$order(this, primary, element_1), rarest[this.y9_1[element_1].length]) <= 0) {
          count_0 = count_0 + 1 | 0;
          checkCountOverflow(count_0);
        }
      }
      tmp$ret$12 = count_0;
    }
    return tmp_0 + tmp$ret$12 | 0;
  };
  protoOf(Lexicon).ye = function (w) {
    return endsWith_0(w, _Char___init__impl__6a9atx(115)) && (inflected$hasRank(this, dropLast(w, 1)) || (endsWith(w, 'es') && inflected$hasRank(this, dropLast(w, 2))) || (endsWith(w, 'ies') && inflected$hasRank(this, dropLast(w, 3) + 'y'))) || (endsWith(w, 'ed') && (inflected$hasRank(this, dropLast(w, 2)) || inflected$hasRank(this, dropLast(w, 1)))) || (endsWith(w, 'ing') && (inflected$hasRank(this, dropLast(w, 3)) || inflected$hasRank(this, dropLast(w, 3) + 'e')));
  };
  protoOf(Lexicon).ha = function (words, wheel, traced, found) {
    var word = this.w9_1.se(traced);
    if (!canSpell(word, wheel))
      return None_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = words.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (item.z8_1 === word) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    var grid = tmp$ret$1;
    if (grid >= 0)
      return new Grid(grid);
    if (found.f1(word))
      return Found_instance;
    var tmp0_safe_receiver = this.x9_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver.zb(word);
    }
    var id = this.ve(word);
    return this.sb(id, 2) ? Bonus_instance : None_instance;
  };
  function subKeys$_anonymous_$visit_k1a0u4(sorted, $minLen, $this_buildList, buffer, start, length) {
    if (start === sorted.length) {
      if (length >= $minLen) {
        $this_buildList.f(concatToString_0(buffer, 0, length));
      }
      return Unit_instance;
    }
    var end = start + 1 | 0;
    while (end < sorted.length && charCodeAt(sorted, end) === charCodeAt(sorted, start)) {
      end = end + 1 | 0;
    }
    subKeys$_anonymous_$visit_k1a0u4(sorted, $minLen, $this_buildList, buffer, end, length);
    var inductionVariable = start;
    var last = end;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        buffer[(length + i | 0) - start | 0] = charCodeAt(sorted, start);
        subKeys$_anonymous_$visit_k1a0u4(sorted, $minLen, $this_buildList, buffer, end, ((length + i | 0) - start | 0) + 1 | 0);
      }
       while (inductionVariable < last);
  }
  function Alphabet_ENGLISH_getInstance() {
    Alphabet_initEntries();
    return Alphabet_ENGLISH_instance;
  }
  function Alphabet_RUSSIAN_getInstance() {
    Alphabet_initEntries();
    return Alphabet_RUSSIAN_instance;
  }
  function Alphabet_RUSSIAN_YO_getInstance() {
    Alphabet_initEntries();
    return Alphabet_RUSSIAN_YO_instance;
  }
  var properties_initialized_Lexicon_kt_svfvy0;
  function _init_properties_Lexicon_kt__23n1ui() {
    if (!properties_initialized_Lexicon_kt_svfvy0) {
      properties_initialized_Lexicon_kt_svfvy0 = true;
      // Inline function 'kotlin.intArrayOf' call
      logThresholds = new Int32Array([2, 2, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 12, 13, 15, 16, 18, 20, 23, 26, 29, 32, 36, 40, 45, 51, 57, 64, 71, 80, 90, 100, 113, 126, 142, 159, 178, 200, 224, 252, 282, 317, 355, 399, 447, 502, 563, 631, 708, 795, 892, 1000, 1123, 1259, 1413, 1585, 1779, 1996, 2239, 2512, 2819, 3163, 3549, 3982, 4467, 5012, 5624, 6310, 7080, 7944, 8913, 10000, 11221, 12590, 14126, 15849, 17783, 19953, 22388, 25119, 28184, 31623, 35482, 39811, 44669, 50119, 56235, 63096, 70795, 79433, 89126]);
    }
  }
  function Rng(state) {
    this.nd_1 = state;
  }
  protoOf(Rng).j = function () {
    var tmp = this;
    var tmp_0 = this.nd_1;
    // Inline function 'kotlin.ULong.toLong' call
    var this_0 = _ULong___init__impl__c78o9k(new Long(2135587861, -1640531527));
    var tmp$ret$0 = _ULong___get_data__impl__fggpzb(this_0);
    tmp.nd_1 = add(tmp_0, tmp$ret$0);
    var z = this.nd_1;
    var tmp_1 = bitwiseXor(z, shiftRightUnsigned(z, 30));
    // Inline function 'kotlin.ULong.toLong' call
    var this_1 = _ULong___init__impl__c78o9k(new Long(484763065, -1084733587));
    var tmp$ret$1 = _ULong___get_data__impl__fggpzb(this_1);
    z = multiply(tmp_1, tmp$ret$1);
    var tmp_2 = bitwiseXor(z, shiftRightUnsigned(z, 27));
    // Inline function 'kotlin.ULong.toLong' call
    var this_2 = _ULong___init__impl__c78o9k(new Long(321982955, -1798288965));
    var tmp$ret$2 = _ULong___get_data__impl__fggpzb(this_2);
    z = multiply(tmp_2, tmp$ret$2);
    return bitwiseXor(z, shiftRightUnsigned(z, 31));
  };
  protoOf(Rng).ze = function (n) {
    return unsignedMod(this.j(), n);
  };
  protoOf(Rng).af = function (n) {
    return convertToInt(this.ze(fromInt(n)));
  };
  protoOf(Rng).bf = function () {
    var tmp0 = shiftRightUnsigned(this.j(), 11);
    // Inline function 'kotlin.Long.times' call
    var other = 1.0 / toNumber(new Long(0, 2097152));
    return toNumber(tmp0) * other;
  };
  protoOf(Rng).od = function (word) {
    var chars = toCharArray(word);
    var inductionVariable = get_lastIndex(chars);
    if (1 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var j = this.af(i + 1 | 0);
        var letter = chars[i];
        chars[i] = chars[j];
        chars[j] = letter;
      }
       while (1 <= inductionVariable);
    return concatToString(chars);
  };
  function mix(parts) {
    var h = new Long(-2052912941, 608135816);
    var inductionVariable = 0;
    var last = parts.length;
    while (inductionVariable < last) {
      var part = parts[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      h = (new Rng(bitwiseXor(h, part))).j();
    }
    return h;
  }
  function permIndex(n, index, salt) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    var this_0 = n - 1 | 0;
    var bits = 32 - clz32(this_0) | 0;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = (bits + 1 | 0) / 2 | 0;
    var half = Math.max(1, b);
    var mask = (1 << half) - 1 | 0;
    var x = index;
    do {
      var a = x >>> half | 0;
      var b_0 = x & mask;
      var inductionVariable = new Long(0, 0);
      if (compare(inductionVariable, new Long(3, 0)) <= 0)
        do {
          var round = inductionVariable;
          inductionVariable = add(inductionVariable, new Long(1, 0));
          var next = a ^ convertToInt(mix(longArrayOf([salt, round, fromInt(b_0)]))) & mask;
          a = b_0;
          b_0 = next;
        }
         while (compare(inductionVariable, new Long(3, 0)) <= 0);
      x = a << half | b_0;
    }
     while (!(0 <= x ? x < n : false));
    return x;
  }
  function get_moveOrder() {
    _init_properties_Search_kt__jwkxdk();
    return moveOrder;
  }
  var moveOrder;
  function get_childOrder() {
    _init_properties_Search_kt__jwkxdk();
    return childOrder;
  }
  var childOrder;
  function Preference(word, score) {
    this.cf_1 = word;
    this.df_1 = score;
  }
  protoOf(Preference).x6 = function () {
    return this.cf_1;
  };
  protoOf(Preference).y6 = function () {
    return this.df_1;
  };
  protoOf(Preference).toString = function () {
    return 'Preference(word=' + toString_1(this.cf_1) + ', score=' + this.df_1 + ')';
  };
  protoOf(Preference).hashCode = function () {
    var result = hashCode_0(this.cf_1);
    result = imul(result, 31) + getNumberHashCode(this.df_1) | 0;
    return result;
  };
  protoOf(Preference).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Preference))
      return false;
    if (!equals(this.cf_1, other.cf_1))
      return false;
    if (!equals(this.df_1, other.df_1))
      return false;
    return true;
  };
  function Move(placement, fit, score) {
    this.ef_1 = placement;
    this.ff_1 = fit;
    this.gf_1 = score;
  }
  protoOf(Move).toString = function () {
    return 'Move(placement=' + this.ef_1.toString() + ', fit=' + this.ff_1.toString() + ', score=' + this.gf_1 + ')';
  };
  protoOf(Move).hashCode = function () {
    var result = this.ef_1.hashCode();
    result = imul(result, 31) + this.ff_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.gf_1) | 0;
    return result;
  };
  protoOf(Move).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Move))
      return false;
    if (!this.ef_1.equals(other.ef_1))
      return false;
    if (!this.ff_1.equals(other.ff_1))
      return false;
    if (!equals(this.gf_1, other.gf_1))
      return false;
    return true;
  };
  function Child(state, key, score) {
    this.hf_1 = state;
    this.if_1 = key;
    this.jf_1 = score;
  }
  protoOf(Child).toString = function () {
    return 'Child(state=' + toString_1(this.hf_1) + ', key=' + toString_1(this.if_1) + ', score=' + this.jf_1 + ')';
  };
  protoOf(Child).hashCode = function () {
    var result = hashCode_0(this.hf_1);
    result = imul(result, 31) + this.if_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.jf_1) | 0;
    return result;
  };
  protoOf(Child).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Child))
      return false;
    if (!equals(this.hf_1, other.hf_1))
      return false;
    if (!this.if_1.equals(other.if_1))
      return false;
    if (!equals(this.jf_1, other.jf_1))
      return false;
    return true;
  };
  function LayoutKey(st) {
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = st.sc_1.k();
    var tmp_2 = longArray(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      var w = st.sc_1.m(tmp_3);
      var cell = (w.ed_1 - imul(st.uc_1.hd_1, 32) | 0) - st.uc_1.jd_1 | 0;
      tmp_2[tmp_3] = bitwiseOr(shiftLeft(fromInt(imul(2, cell) + w.fd_1 | 0), 24), fromInt(w.dd_1.xc_1));
      tmp_0 = tmp_0 + 1 | 0;
    }
    // Inline function 'kotlin.apply' call
    sort_0(tmp_2);
    tmp.kf_1 = tmp_2;
    this.lf_1 = contentHashCode(this.kf_1);
  }
  protoOf(LayoutKey).equals = function (other) {
    var tmp;
    if (other instanceof LayoutKey) {
      tmp = contentEquals(this.kf_1, other.kf_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(LayoutKey).hashCode = function () {
    return this.lf_1;
  };
  protoOf(LayoutKey).mf = function (other) {
    var inductionVariable = 0;
    var tmp0 = this.kf_1.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = other.kf_1.length;
    var last = Math.min(tmp0, b);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var cmp = this.kf_1[i].x1(other.kf_1[i]);
        if (!(cmp === 0))
          return cmp;
      }
       while (inductionVariable < last);
    return compareTo(this.kf_1.length, other.kf_1.length);
  };
  protoOf(LayoutKey).c = function (other) {
    return this.mf(other instanceof LayoutKey ? other : THROW_CCE());
  };
  function search(lex, rules, rootId, rng, ops, target) {
    target = target === VOID ? null : target;
    _init_properties_Search_kt__jwkxdk();
    var root = lex.y9_1[rootId];
    return search_0(lex, rules, root, listOf(new Placed(root, 0, 0, 0)), rng, ops, VOID, VOID, VOID, target, true);
  }
  function search_0(lex, rules, wheel, frozen, rng, ops, must, ban, maxWords, target, coverCommon, minNew) {
    must = must === VOID ? null : must;
    ban = ban === VOID ? emptySet() : ban;
    maxWords = maxWords === VOID ? rules.qb_1 : maxWords;
    target = target === VOID ? null : target;
    coverCommon = coverCommon === VOID ? false : coverCommon;
    minNew = minNew === VOID ? 1 : minNew;
    _init_properties_Search_kt__jwkxdk();
    var first_0 = lex.ve(first(frozen).z8_1);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = lex.oc(wheel, VOID, lex.we(rules.pb_1));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      if (!(element === first_0) && rules.kc(lex, element) && !ban.f1(lex.y9_1[element])) {
        destination.f(element);
      }
    }
    var ids = destination;
    var count = ids.k() + frozen.k() | 0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(frozen, 10));
    var _iterator__ex2g4s_0 = frozen.h();
    while (_iterator__ex2g4s_0.i()) {
      var item = _iterator__ex2g4s_0.j();
      var tmp$ret$3 = lex.ve(item.z8_1);
      destination_0.f(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = plus(ids, destination_0);
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s_1 = this_0.h();
    while (_iterator__ex2g4s_1.i()) {
      var item_0 = _iterator__ex2g4s_1.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var tmp;
      if (item_0 < 0) {
        var index_0 = i - ids.k() | 0;
        var word = frozen.m(index_0).z8_1;
        tmp = new Candidate(lex.y9_1.length + index_0 | 0, word, letterKey(word), 0, i, count);
      } else {
        var log = rules.kb_1 ? logRank(lex.hc(item_0, true)) : lex.ca_1[item_0];
        tmp = new Candidate(item_0, lex.y9_1[item_0], lex.da_1[item_0], log, i, count);
      }
      var tmp$ret$6 = tmp;
      destination_1.f(tmp$ret$6);
    }
    var words = destination_1;
    var inductionVariable = 0;
    var last = words.k() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < i_0)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var duplicate = nearDuplicate(words.m(i_0).yc_1, words.m(j).yc_1);
            words.m(i_0).cd_1[j] = duplicate;
            words.m(j).cd_1[i_0] = duplicate;
          }
           while (inductionVariable_0 < i_0);
      }
       while (inductionVariable <= last);
    var candidates = take(words, ids.k());
    var tmp_0 = 0;
    var tmp_1 = words.k();
    var tmp_2 = new Int32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      var w = words.m(tmp_3);
      var tmp_4;
      var tmp_5;
      var tmp_6;
      if (coverCommon) {
        var containsUpper = lex.y9_1.length - 1 | 0;
        var containsArg = w.xc_1;
        tmp_6 = 0 <= containsArg ? containsArg <= containsUpper : false;
      } else {
        tmp_6 = false;
      }
      if (tmp_6) {
        tmp_5 = rules.fc(lex, w.xc_1);
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        tmp_4 = w.yc_1.length >= 5 ? 2 : 1;
      } else {
        tmp_4 = 0;
      }
      tmp_2[tmp_3] = tmp_4;
      tmp_0 = tmp_0 + 1 | 0;
    }
    var common = tmp_2;
    // Inline function 'kotlin.collections.count' call
    var count_0 = 0;
    var inductionVariable_1 = 0;
    var last_0 = common.length;
    while (inductionVariable_1 < last_0) {
      var element_0 = common[inductionVariable_1];
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      if (element_0 > 0) {
        count_0 = count_0 + 1 | 0;
      }
    }
    var commonCount = count_0;
    if (imul(3, maxWords) < imul(2, commonCount))
      return null;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = words.h();
    while (_iterator__ex2g4s_2.i()) {
      var element_1 = _iterator__ex2g4s_2.j();
      if (common[element_1.bd_1] === 2) {
        destination_2.f(element_1);
      }
    }
    var longs = destination_2;
    var tmp_7;
    // Inline function 'kotlin.collections.groupingBy' call
    var tmp$ret$15 = new search$$inlined$groupingBy$1(longs);
    var tmp0_0 = eachCount(tmp$ret$15).m1();
    var tmp$ret$16;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_8;
      if (isInterface(tmp0_0, Collection)) {
        tmp_8 = tmp0_0.l();
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        tmp$ret$16 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_3 = tmp0_0.h();
      while (_iterator__ex2g4s_3.i()) {
        var element_2 = _iterator__ex2g4s_3.j();
        if (element_2 > rules.bb_1) {
          tmp$ret$16 = true;
          break $l$block_0;
        }
      }
      tmp$ret$16 = false;
    }
    if (tmp$ret$16) {
      tmp_7 = true;
    } else {
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var progression = get_indices_0(longs);
      var inductionVariable_2 = progression.m7_1;
      var last_1 = progression.n7_1;
      if (inductionVariable_2 <= last_1)
        do {
          var element_3 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp_9 = sum;
          var i_1 = element_3;
          var tmp0_1 = until(0, i_1);
          var tmp$ret$18;
          $l$block_1: {
            // Inline function 'kotlin.collections.count' call
            var tmp_10;
            if (isInterface(tmp0_1, Collection)) {
              tmp_10 = tmp0_1.l();
            } else {
              tmp_10 = false;
            }
            if (tmp_10) {
              tmp$ret$18 = 0;
              break $l$block_1;
            }
            var count_1 = 0;
            var inductionVariable_3 = tmp0_1.m7_1;
            var last_2 = tmp0_1.n7_1;
            if (inductionVariable_3 <= last_2)
              do {
                var element_4 = inductionVariable_3;
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                var it = element_4;
                if (longs.m(i_1).cd_1[longs.m(it).bd_1]) {
                  count_1 = count_1 + 1 | 0;
                  checkCountOverflow(count_1);
                }
              }
               while (!(element_4 === last_2));
            tmp$ret$18 = count_1;
          }
          sum = tmp_9 + tmp$ret$18 | 0;
        }
         while (!(element_3 === last_1));
      tmp_7 = sum > rules.ta_1;
    }
    if (tmp_7)
      return null;
    var tmp_11 = 0;
    var tmp_12 = words.k();
    var tmp_13 = booleanArray(tmp_12);
    while (tmp_11 < tmp_12) {
      var tmp_14 = tmp_11;
      var tmp_15;
      var containsUpper_0 = lex.y9_1.length - 1 | 0;
      var containsArg_0 = words.m(tmp_14).xc_1;
      if (0 <= containsArg_0 ? containsArg_0 <= containsUpper_0 : false) {
        tmp_15 = lex.sb(words.m(tmp_14).xc_1, 16);
      } else {
        tmp_15 = false;
      }
      tmp_13[tmp_14] = tmp_15;
      tmp_11 = tmp_11 + 1 | 0;
    }
    var rare = tmp_13;
    // Inline function 'kotlin.collections.associateBy' call
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(candidates, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination_3 = LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s_4 = candidates.h();
    while (_iterator__ex2g4s_4.i()) {
      var element_5 = _iterator__ex2g4s_4.j();
      var tmp$ret$23 = element_5.yc_1;
      destination_3.c2(tmp$ret$23, element_5);
    }
    var pool = destination_3;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(candidates, 10));
    var _iterator__ex2g4s_5 = candidates.h();
    while (_iterator__ex2g4s_5.i()) {
      var item_1 = _iterator__ex2g4s_5.j();
      var tmp$ret$26 = lex.ye(item_1.yc_1);
      destination_4.f(tmp$ret$26);
    }
    var inflected = destination_4;
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(frozen, 10));
    var index_1 = 0;
    var _iterator__ex2g4s_6 = frozen.h();
    while (_iterator__ex2g4s_6.i()) {
      var item_2 = _iterator__ex2g4s_6.j();
      var _unary__edvuaz_0 = index_1;
      index_1 = _unary__edvuaz_0 + 1 | 0;
      var i_2 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp$ret$29 = new Placement(words.m(ids.k() + i_2 | 0), (528 + imul(item_2.a9_1, 32) | 0) + item_2.b9_1 | 0, item_2.c9_1);
      destination_5.f(tmp$ret$29);
    }
    var start = rebuild(destination_5, lex.w9_1);
    var best = null;
    var bestScore = -Infinity;
    var inductionVariable_4 = 0;
    var last_3 = rules.eb_1;
    if (inductionVariable_4 < last_3)
      $l$loop: do {
        var restart = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        if (ops.nc_1 >= rules.ua_1)
          break $l$loop;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(candidates, 10));
        var _iterator__ex2g4s_7 = candidates.h();
        while (_iterator__ex2g4s_7.i()) {
          var item_3 = _iterator__ex2g4s_7.j();
          var tmp$ret$32 = new Preference(item_3, (item_3.yc_1.length - 2 | 0) - rules.fb_1 * item_3.ad_1 + 1.5 * rng.bf() + imul(3, common[item_3.bd_1]) - (inflected.m(item_3.bd_1) ? 1.0 : 0.0) + (rare[item_3.bd_1] ? rules.mb_1 : 0.0));
          destination_6.f(tmp$ret$32);
        }
        var tmp_16 = destination_6;
        // Inline function 'kotlin.comparisons.compareByDescending' call
        var tmp_17 = search$lambda;
        // Inline function 'kotlin.comparisons.thenBy' call
        var this_1 = new sam$kotlin_Comparator$0_3(tmp_17);
        var tmp_18 = search$lambda_0(this_1);
        var tmp$ret$36 = new sam$kotlin_Comparator$0_3(tmp_18);
        var order = sortedWith(tmp_16, tmp$ret$36);
        var beam = listOf(start);
        var seen = HashSet_init_$Create$();
        $l$loop_0: while (true) {
          var tmp_19;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!beam.l()) {
            tmp_19 = ops.nc_1 < rules.ua_1;
          } else {
            tmp_19 = false;
          }
          if (!tmp_19) {
            break $l$loop_0;
          }
          var children = ArrayList_init_$Create$();
          var _iterator__ex2g4s_8 = beam.h();
          $l$loop_1: while (_iterator__ex2g4s_8.i()) {
            var st = _iterator__ex2g4s_8.j();
            if (st.sc_1.k() >= maxWords)
              continue $l$loop_1;
            var _iterator__ex2g4s_9 = moves(st, order, rules, pool, rng, ops, st.sc_1.k() === frozen.k() ? must : null).h();
            while (_iterator__ex2g4s_9.i()) {
              var move = _iterator__ex2g4s_9.j();
              var child = st.td();
              child.ud(move.ef_1);
              var short = child.wc_1;
              var _iterator__ex2g4s_10 = move.ff_1.zd_1.h();
              while (_iterator__ex2g4s_10.i()) {
                var extra = _iterator__ex2g4s_10.j();
                child.ud(extra);
              }
              child.wc_1 = short;
              child.uc_1 = move.ff_1.ae_1;
              children.f(child);
            }
          }
          var next = ArrayList_init_$Create$_0(children.k());
          var _iterator__ex2g4s_11 = children.h();
          $l$loop_2: while (_iterator__ex2g4s_11.i()) {
            var child_0 = _iterator__ex2g4s_11.j();
            var key = new LayoutKey(child_0);
            if (!seen.f(key))
              continue $l$loop_2;
            ops.nc_1 = ops.nc_1 + imul(2, child_0.sc_1.k()) | 0;
            var metrics = child_0.xd();
            var score = metrics.qe();
            var stripped = metrics.fe_1 > 0 ? stripHangs(child_0) : child_0;
            var gated = stripped === child_0 ? metrics : stripped.xd();
            var neff = gated.pe();
            var tmp0_2 = stripped.sc_1;
            var tmp$ret$38;
            $l$block_2: {
              // Inline function 'kotlin.collections.count' call
              var tmp_20;
              if (isInterface(tmp0_2, Collection)) {
                tmp_20 = tmp0_2.l();
              } else {
                tmp_20 = false;
              }
              if (tmp_20) {
                tmp$ret$38 = 0;
                break $l$block_2;
              }
              var count_2 = 0;
              var _iterator__ex2g4s_12 = tmp0_2.h();
              while (_iterator__ex2g4s_12.i()) {
                var element_6 = _iterator__ex2g4s_12.j();
                if (rare[element_6.dd_1.bd_1]) {
                  count_2 = count_2 + 1 | 0;
                  checkCountOverflow(count_2);
                }
              }
              tmp$ret$38 = count_2;
            }
            var gems = tmp$ret$38;
            var tmp0_3 = stripped.sc_1;
            var tmp$ret$40;
            $l$block_3: {
              // Inline function 'kotlin.collections.count' call
              var tmp_21;
              if (isInterface(tmp0_3, Collection)) {
                tmp_21 = tmp0_3.l();
              } else {
                tmp_21 = false;
              }
              if (tmp_21) {
                tmp$ret$40 = 0;
                break $l$block_3;
              }
              var count_3 = 0;
              var _iterator__ex2g4s_13 = tmp0_3.h();
              while (_iterator__ex2g4s_13.i()) {
                var element_7 = _iterator__ex2g4s_13.j();
                if (common[element_7.dd_1.bd_1] > 0) {
                  count_3 = count_3 + 1 | 0;
                  checkCountOverflow(count_3);
                }
              }
              tmp$ret$40 = count_3;
            }
            var coverage = tmp$ret$40;
            var tmp_22 = gated.qe() + 1.5 * coverage + rules.mb_1 * gems;
            var tmp_23;
            if (target == null) {
              tmp_23 = neff;
            } else {
              var tmp_24 = -1.75;
              // Inline function 'kotlin.math.abs' call
              var x = neff - target;
              tmp_23 = tmp_24 * Math.abs(x);
            }
            var pick = tmp_22 + tmp_23;
            var tmp_25;
            var tmp_26;
            if (pick > bestScore && (stripped.sc_1.k() - frozen.k() | 0) >= minNew && gated.re(rules) && imul(3, coverage) >= imul(2, commonCount) && (rules.lb_1 === 0 || gems >= rules.lb_1)) {
              var tmp0_4 = stripped.sc_1;
              var tmp$ret$43;
              $l$block_4: {
                // Inline function 'kotlin.collections.count' call
                var tmp_27;
                if (isInterface(tmp0_4, Collection)) {
                  tmp_27 = tmp0_4.l();
                } else {
                  tmp_27 = false;
                }
                if (tmp_27) {
                  tmp$ret$43 = 0;
                  break $l$block_4;
                }
                var count_4 = 0;
                var _iterator__ex2g4s_14 = tmp0_4.h();
                while (_iterator__ex2g4s_14.i()) {
                  var element_8 = _iterator__ex2g4s_14.j();
                  if (common[element_8.dd_1.bd_1] === 2) {
                    count_4 = count_4 + 1 | 0;
                    checkCountOverflow(count_4);
                  }
                }
                tmp$ret$43 = count_4;
              }
              tmp_26 = tmp$ret$43 === longs.k();
            } else {
              tmp_26 = false;
            }
            if (tmp_26) {
              var tmp_28;
              var tmp_29 = must;
              if ((tmp_29 == null ? null : new Char(tmp_29)) == null) {
                tmp_28 = true;
              } else {
                var tmp0_5 = drop(stripped.sc_1, frozen.k());
                var tmp$ret$45;
                $l$block_6: {
                  // Inline function 'kotlin.collections.any' call
                  var tmp_30;
                  if (isInterface(tmp0_5, Collection)) {
                    tmp_30 = tmp0_5.l();
                  } else {
                    tmp_30 = false;
                  }
                  if (tmp_30) {
                    tmp$ret$45 = false;
                    break $l$block_6;
                  }
                  var _iterator__ex2g4s_15 = tmp0_5.h();
                  while (_iterator__ex2g4s_15.i()) {
                    var element_9 = _iterator__ex2g4s_15.j();
                    if (contains_0(element_9.dd_1.yc_1, must)) {
                      tmp$ret$45 = true;
                      break $l$block_6;
                    }
                  }
                  tmp$ret$45 = false;
                }
                tmp_28 = tmp$ret$45;
              }
              tmp_25 = tmp_28;
            } else {
              tmp_25 = false;
            }
            if (tmp_25) {
              best = to(stripped, gated);
              bestScore = pick;
            }
            // Inline function 'kotlin.collections.sumOf' call
            var sum_0 = 0;
            var _iterator__ex2g4s_16 = child_0.sc_1.h();
            while (_iterator__ex2g4s_16.i()) {
              var element_10 = _iterator__ex2g4s_16.j();
              var tmp_31 = sum_0;
              sum_0 = tmp_31 + (common[element_10.dd_1.bd_1] + (rare[element_10.dd_1.bd_1] ? rules.mb_1 : 0.0));
            }
            var tmp$ret$48 = sum_0;
            next.f(new Child(child_0, key, score + tmp$ret$48 + 0.5 * metrics.be_1 + 0.5 * rng.bf()));
          }
          sortWith_0(next, get_childOrder());
          // Inline function 'kotlin.collections.map' call
          var this_2 = take(next, rules.cb_1);
          // Inline function 'kotlin.collections.mapTo' call
          var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
          var _iterator__ex2g4s_17 = this_2.h();
          while (_iterator__ex2g4s_17.i()) {
            var item_4 = _iterator__ex2g4s_17.j();
            var tmp$ret$49 = item_4.hf_1;
            destination_7.f(tmp$ret$49);
          }
          beam = destination_7;
        }
      }
       while (inductionVariable_4 < last_3);
    return best;
  }
  function moves(st, order, rules, pool, rng, ops, must) {
    _init_properties_Search_kt__jwkxdk();
    var tmp = 0;
    var tmp_0 = st.pc_1.la_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = ArrayList_init_$Create$();
      tmp = tmp + 1 | 0;
    }
    var letters = tmp_1;
    var inductionVariable = 0;
    var last = st.tc_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = st.rc_1[i];
        var cell = st.qc_1[p];
        if (!((cell & 192) === 192)) {
          letters[(cell & 63) - 1 | 0].f(imul(2, p) + (!((cell & 64) === 0) ? 1 : 0) | 0);
        }
      }
       while (inductionVariable < last);
    var moves = ArrayList_init_$Create$();
    var tried = new Int32Array(imul(2, st.qc_1.length));
    var _iterator__ex2g4s = order.h();
    $l$loop_3: while (_iterator__ex2g4s.i()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.j();
      var word = _destruct__k2r9zo.x6();
      var pref = _destruct__k2r9zo.y6();
      ops.nc_1 = ops.nc_1 + st.sc_1.k() | 0;
      var n = word.yc_1.length;
      var tmp_2;
      var tmp_3;
      var tmp_4;
      if (rules.va_1 && n < rules.ya_1) {
        tmp_4 = true;
      } else {
        var tmp_5;
        var tmp_6 = must;
        if (!((tmp_6 == null ? null : new Char(tmp_6)) == null)) {
          tmp_5 = !contains_0(word.yc_1, must);
        } else {
          tmp_5 = false;
        }
        tmp_4 = tmp_5;
      }
      if (tmp_4) {
        tmp_3 = true;
      } else {
        tmp_3 = !st.wd(word, rules);
      }
      if (tmp_3) {
        tmp_2 = true;
      } else {
        tmp_2 = (n === 3 && st.wc_1 >= rules.sa_1);
      }
      if (tmp_2)
        continue $l$loop_3;
      ops.nc_1 = ops.nc_1 + 1 | 0;
      var indexedObject = word.yc_1;
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      while (inductionVariable_0 < last_0) {
        var j = inductionVariable_0;
        var ch = charCodeAt(indexedObject, inductionVariable_0);
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var _iterator__ex2g4s_0 = letters[st.pc_1.vd(ch)].h();
        $l$loop_2: while (_iterator__ex2g4s_0.i()) {
          var anchor = _iterator__ex2g4s_0.j();
          var dir = anchor & 1;
          var start = (anchor / 2 | 0) - imul(j, stride(dir)) | 0;
          var position = imul(2, start) + dir | 0;
          if (tried[position] === (word.bd_1 + 1 | 0))
            continue $l$loop_2;
          tried[position] = word.bd_1 + 1 | 0;
          var tmp0_elvis_lhs = check(st, word, start, dir, rules, pool, ops);
          var tmp_7;
          if (tmp0_elvis_lhs == null) {
            continue $l$loop_2;
          } else {
            tmp_7 = tmp0_elvis_lhs;
          }
          var fit = tmp_7;
          var placed = new Placement(word, start, dir);
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!fit.zd_1.l()) {
            var tmp_8 = st.td();
            tmp_8.ud(placed);
            var tmp0 = fit.zd_1;
            var tmp$ret$3;
            $l$block_0: {
              // Inline function 'kotlin.collections.all' call
              var tmp_9;
              if (isInterface(tmp0, Collection)) {
                tmp_9 = tmp0.l();
              } else {
                tmp_9 = false;
              }
              if (tmp_9) {
                tmp$ret$3 = true;
                break $l$block_0;
              }
              var _iterator__ex2g4s_1 = tmp0.h();
              while (_iterator__ex2g4s_1.i()) {
                var element = _iterator__ex2g4s_1.j();
                // Inline function 'kotlin.also' call
                var this_0 = tmp_8.wd(element.dd_1, rules);
                if (this_0) {
                  tmp_8.ud(element);
                }
                if (!this_0) {
                  tmp$ret$3 = false;
                  break $l$block_0;
                }
              }
              tmp$ret$3 = true;
            }
            if (!tmp$ret$3)
              continue $l$loop_2;
          }
          // Inline function 'kotlin.collections.sumOf' call
          var sum = 0;
          var _iterator__ex2g4s_2 = fit.zd_1.h();
          while (_iterator__ex2g4s_2.i()) {
            var element_0 = _iterator__ex2g4s_2.j();
            var tmp_10 = sum;
            sum = tmp_10 + (element_0.dd_1.yc_1.length - 1 | 0) | 0;
          }
          var tmp$ret$8 = sum;
          var xs = fit.yd_1 + tmp$ret$8 | 0;
          var grow = ((fit.ae_1.ld() + fit.ae_1.md() | 0) - st.uc_1.ld() | 0) - st.uc_1.md() | 0;
          var hang = fit.yd_1 === 1 && fit.zd_1.l() && (!(st.qc_1[start] === 0) || !(st.qc_1[placed.pd(n - 1 | 0)] === 0));
          var value = imul(8, xs - 1 | 0) + rules.ib_1 * n + pref - rules.jb_1 * grow - imul(3, hang ? 1 : 0);
          moves.f(new Move(placed, fit, value + 2 * rng.bf()));
        }
      }
      if (ops.nc_1 >= rules.ua_1)
        break $l$loop_3;
    }
    sortWith_0(moves, get_moveOrder());
    var tmp_11;
    if (rules.cb_1 === 1) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_11 = !moves.l();
    } else {
      tmp_11 = false;
    }
    if (tmp_11) {
      var u = rng.bf();
      var k = u < 0.6 ? 0 : u < 0.85 ? 1 : 2;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = get_lastIndex_1(moves);
      var tmp$ret$10 = Math.min(k, b);
      return listOf(moves.m(tmp$ret$10));
    }
    return take(moves, rules.db_1);
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.nf_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).l6 = function (a, b) {
    return this.nf_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).y1 = function () {
    return this.nf_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function sam$kotlin_Comparator$0_2(function_0) {
    this.of_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).l6 = function (a, b) {
    return this.of_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).y1 = function () {
    return this.of_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function sam$kotlin_Comparator$0_3(function_0) {
    this.pf_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).l6 = function (a, b) {
    return this.pf_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).y1 = function () {
    return this.pf_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function moveOrder$lambda(a, b) {
    _init_properties_Search_kt__jwkxdk();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.gf_1;
    var tmp$ret$1 = a.gf_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function moveOrder$lambda_0($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.ef_1.dd_1.xc_1;
        var tmp$ret$1 = b.ef_1.dd_1.xc_1;
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  function moveOrder$lambda_1($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.ef_1.ed_1;
        var tmp$ret$1 = b.ef_1.ed_1;
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  function moveOrder$lambda_2($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.ef_1.fd_1;
        var tmp$ret$1 = b.ef_1.fd_1;
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  function childOrder$lambda(a, b) {
    _init_properties_Search_kt__jwkxdk();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.jf_1;
    var tmp$ret$1 = a.jf_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function childOrder$lambda_0($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.if_1;
        var tmp$ret$1 = b.if_1;
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  function search$$inlined$groupingBy$1($this) {
    this.qf_1 = $this;
  }
  protoOf(search$$inlined$groupingBy$1).a2 = function () {
    return this.qf_1.h();
  };
  protoOf(search$$inlined$groupingBy$1).rf = function (element) {
    return element.zc_1;
  };
  protoOf(search$$inlined$groupingBy$1).b2 = function (element) {
    return this.rf((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function search$lambda(a, b) {
    _init_properties_Search_kt__jwkxdk();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.df_1;
    var tmp$ret$1 = a.df_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function search$lambda_0($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.cf_1.xc_1;
        var tmp$ret$1 = b.cf_1.xc_1;
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  var properties_initialized_Search_kt_5h204q;
  function _init_properties_Search_kt__jwkxdk() {
    if (!properties_initialized_Search_kt_5h204q) {
      properties_initialized_Search_kt_5h204q = true;
      // Inline function 'kotlin.comparisons.compareByDescending' call
      var tmp = moveOrder$lambda;
      // Inline function 'kotlin.comparisons.thenBy' call
      var this_0 = new sam$kotlin_Comparator$0_1(tmp);
      var tmp_0 = moveOrder$lambda_0(this_0);
      // Inline function 'kotlin.comparisons.thenBy' call
      var this_1 = new sam$kotlin_Comparator$0_1(tmp_0);
      var tmp_1 = moveOrder$lambda_1(this_1);
      // Inline function 'kotlin.comparisons.thenBy' call
      var this_2 = new sam$kotlin_Comparator$0_1(tmp_1);
      var tmp_2 = moveOrder$lambda_2(this_2);
      moveOrder = new sam$kotlin_Comparator$0_1(tmp_2);
      // Inline function 'kotlin.comparisons.compareByDescending' call
      var tmp_3 = childOrder$lambda;
      // Inline function 'kotlin.comparisons.thenBy' call
      var this_3 = new sam$kotlin_Comparator$0_2(tmp_3);
      var tmp_4 = childOrder$lambda_0(this_3);
      childOrder = new sam$kotlin_Comparator$0_2(tmp_4);
    }
  }
  //region block: post-declaration
  protoOf(InternalHashMap).a4 = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  Companion_instance_7 = new Companion_7();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_10 = new Companion_10();
  Companion_instance_11 = new Companion_11();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Bonus_instance = new Bonus();
  Found_instance = new Found();
  None_instance = new None();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $com = _.com || (_.com = {});
    var $com$miklushov = $com.miklushov || ($com.miklushov = {});
    var $com$miklushov$wordwisp = $com$miklushov.wordwisp || ($com$miklushov.wordwisp = {});
    var $com$miklushov$wordwisp$engine = $com$miklushov$wordwisp.engine || ($com$miklushov$wordwisp.engine = {});
    $com$miklushov$wordwisp$engine.BrowserEngine = BrowserEngine;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));
