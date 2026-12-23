// Wordwisp v0.7.4 · Kotlin/JS · GPL-3.0 · see daily/NOTICES.txt and ../tools/build-ink.py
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
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis.ink = factory(typeof ink === 'undefined' ? {} : ink);
}(function (_) {
  'use strict';
  //region block: imports
  var isView = ArrayBuffer.isView;
  var imul = Math.imul;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, Collection]);
  initMetadataForCompanion(Companion);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, Collection]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(Offset, 'Offset');
  initMetadataForClass(Rect, 'Rect');
  initMetadataForClass(Path, 'Path', Path);
  initMetadataForClass(GooShape, 'GooShape', GooShape);
  initMetadataForClass(Goo, 'Goo', Goo);
  //endregion
  function CharSequence() {
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.a(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.a(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.a(truncated);
    }
    buffer.a(postfix);
    return buffer;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.a(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.b();
    $l$loop: while (_iterator__ex2g4s.c()) {
      var element = _iterator__ex2g4s.d();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.a(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.a(truncated);
    }
    buffer.a(postfix);
    return buffer;
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_1().e_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function step(_this__u8e3s4, step) {
    checkStepIsPositive(step > 0, step);
    return Companion_instance_2.i(_this__u8e3s4.f_1, _this__u8e3s4.g_1, _this__u8e3s4.h_1 > 0 ? step : -step | 0);
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char() {
  }
  function KtList() {
  }
  function Collection() {
  }
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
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
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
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
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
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
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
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
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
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
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Float32Array(newSize));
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
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  function IteratorImpl($outer) {
    this.o_1 = $outer;
    this.m_1 = 0;
    this.n_1 = -1;
  }
  protoOf(IteratorImpl).c = function () {
    return this.m_1 < this.o_1.j();
  };
  protoOf(IteratorImpl).d = function () {
    if (!this.c())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m_1;
    this.m_1 = _unary__edvuaz + 1 | 0;
    tmp.n_1 = _unary__edvuaz;
    return this.o_1.l(this.n_1);
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.p_1 = 0;
  }
  protoOf(AbstractMutableList).b = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_0.r(this, other);
  };
  function Companion() {
    Companion_instance = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.u_1 = true;
    tmp.v_1 = this_0;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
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
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_0.w(index, $this.j());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance();
    AbstractMutableList.call(this);
    this.t_1 = array;
    this.u_1 = false;
  }
  protoOf(ArrayList).j = function () {
    return this.t_1.length;
  };
  protoOf(ArrayList).l = function (index) {
    var tmp = this.t_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).x = function (element) {
    this.y();
    // Inline function 'kotlin.js.asDynamic' call
    this.t_1.push(element);
    this.p_1 = this.p_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.t_1);
  };
  protoOf(ArrayList).z = function () {
    return [].slice.call(this.t_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.z();
  };
  protoOf(ArrayList).y = function () {
    if (this.u_1)
      throw UnsupportedOperationException_init_$Create$();
  };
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
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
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
  function round(x) {
    if (!(x % 0.5 === 0.0)) {
      return Math.round(x);
    }
    // Inline function 'kotlin.math.floor' call
    var floor = Math.floor(x);
    var tmp;
    if (floor % 2 === 0.0) {
      tmp = floor;
    } else {
      // Inline function 'kotlin.math.ceil' call
      tmp = Math.ceil(x);
    }
    return tmp;
  }
  function StringBuilder_init_$Init$($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$() {
    return StringBuilder_init_$Init$(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.c1_1 = content;
  }
  protoOf(StringBuilder).d1 = function (value) {
    this.c1_1 = this.c1_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).a = function (value) {
    this.c1_1 = this.c1_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).e1 = function (value) {
    return this.f1(value.toString());
  };
  protoOf(StringBuilder).f1 = function (value) {
    var tmp = this;
    var tmp_0 = this.c1_1;
    tmp.c1_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.c1_1;
  };
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).k = function () {
    return this.j() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function Companion_0() {
    this.q_1 = 2147483639;
  }
  protoOf(Companion_0).w = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_0).r = function (c, other) {
    if (!(c.j() === other.j()))
      return false;
    var otherIterator = other.b();
    var _iterator__ex2g4s = c.b();
    while (_iterator__ex2g4s.c()) {
      var elem = _iterator__ex2g4s.d();
      var elemOther = otherIterator.d();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.k()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.j();
    var destination = Array(size);
    var iterator = collection.b();
    var index = 0;
    while (iterator.c()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.d();
    }
    return destination;
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function IntIterator() {
  }
  protoOf(IntIterator).d = function () {
    return this.g1();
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
  function Companion_1() {
    Companion_instance_1 = this;
    this.e_1 = new IntRange(1, 0);
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_1();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).k = function () {
    return this.f_1 > this.g_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.k() && other.k() || (this.f_1 === other.f_1 && this.g_1 === other.g_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.f_1 + '..' + this.g_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.k1_1 = step;
    this.l1_1 = last;
    this.m1_1 = this.k1_1 > 0 ? first <= last : first >= last;
    this.n1_1 = this.m1_1 ? first : this.l1_1;
  }
  protoOf(IntProgressionIterator).c = function () {
    return this.m1_1;
  };
  protoOf(IntProgressionIterator).g1 = function () {
    var value = this.n1_1;
    if (value === this.l1_1) {
      if (!this.m1_1)
        throw NoSuchElementException_init_$Create$();
      this.m1_1 = false;
    } else {
      this.n1_1 = this.n1_1 + this.k1_1 | 0;
    }
    return value;
  };
  function Companion_2() {
  }
  protoOf(Companion_2).i = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.f_1 = start;
    this.g_1 = getProgressionLastElement(start, endInclusive, step);
    this.h_1 = step;
  }
  protoOf(IntProgression).b = function () {
    return new IntProgressionIterator(this.f_1, this.g_1, this.h_1);
  };
  protoOf(IntProgression).k = function () {
    return this.h_1 > 0 ? this.f_1 > this.g_1 : this.f_1 < this.g_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.k() && other.k() || (this.f_1 === other.f_1 && this.g_1 === other.g_1 && this.h_1 === other.h_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).toString = function () {
    return this.h_1 > 0 ? '' + this.f_1 + '..' + this.g_1 + ' step ' + this.h_1 : '' + this.f_1 + ' downTo ' + this.g_1 + ' step ' + (-this.h_1 | 0);
  };
  function checkStepIsPositive(isPositive, step) {
    if (!isPositive)
      throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
  }
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.a(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.a(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.d1(element.o1_1);
        else {
          _this__u8e3s4.a(toString_1(element));
        }
      }
    }
  }
  function get_outlines() {
    _init_properties_Wheel_kt__9rbecp();
    return outlines;
  }
  var outlines;
  function drawTrail(xy, spacing, diameter, scale, reach) {
    _init_properties_Wheel_kt__9rbecp();
    var path = new Path();
    var cap = 20.4 * scale;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = diameter - spacing;
    var range = Math.max(1.0, b);
    var released = reach < 1.0;
    var tmp0 = until(0, xy.length / 3 | 0);
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.k();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$1 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.f_1;
      var last = tmp0.g_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (xy[imul(3, it) + 2 | 0] >= 0.0) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$1 = count;
    }
    var links = tmp$ret$1;
    get_outlines().q1_1 = 0;
    var prev = null;
    var radius = 0.0;
    var nestedLast = xy.length - 1 | 0;
    var inductionVariable_0 = 0;
    var last_0 = getProgressionLastElement(0, nestedLast, 3);
    if (inductionVariable_0 <= last_0)
      $l$loop: do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 3 | 0;
        var target = new Offset(xy[i], xy[i + 1 | 0]);
        var growth = xy[i + 2 | 0];
        var last_1 = prev;
        if (growth < 0.0 && !(last_1 == null)) {
          var tip = new Offset(xy[i - 3 | 0], xy[i - 2 | 0]);
          var at = released ? last_1.o2(target.m2(tip).n2(coerceAtLeast(1.0 - (1.0 - reach) * links, 0.0))) : target;
          var r = -growth * cap * reach;
          var length = at.m2(last_1).p2();
          if (length + r > radius) {
            tailShape(path, get_outlines(), last_1, radius, at, r, (length - spacing) / range);
          }
          continue $l$loop;
        }
        var r_0 = wheelDiscRadius(i === 0) * scale * growth * reach;
        var left = released && !(last_1 == null) ? coerceIn((reach - ((i / 3 | 0) - 1.0) / links) * links, 0.0, 1.0) : 1.0;
        var tmp_0;
        if (last_1 == null || left === 1.0) {
          tmp_0 = target;
        } else {
          // Inline function 'kotlin.comparisons.minOf' call
          var b_0 = r_0 / 2.0;
          var fade = Math.min(1.0, b_0);
          tmp_0 = last_1.o2(target.m2(new Offset(xy[i - 3 | 0], xy[i - 2 | 0])).n2(left * fade * fade * fade * fade));
        }
        var at_0 = tmp_0;
        if (left > 0.0) {
          circlePath(path, at_0, r_0);
        }
        if (!(last_1 == null)) {
          var tmp_1;
          if (released) {
            var tmp0_0 = cap * reach;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_1 = radius;
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_2 = Math.min(cap, b_1, r_0);
            tmp_1 = Math.max(tmp0_0, b_2);
          } else {
            tmp_1 = cap;
          }
          var strand_0 = tmp_1;
          var held = released ? coerceIn((reach - 0.815) / 0.235, 0.0, 1.0) : -1.0;
          strand(path, get_outlines(), last_1, radius, at_0, r_0, strand_0, (at_0.m2(last_1).p2() - spacing) / range, left, held);
        }
        radius = r_0;
        prev = at_0;
      }
       while (!(i === last_0));
    joinPath(path, get_outlines(), 0.6911765 * cap);
    return path.q2_1.toString();
  }
  function Offset(x, y) {
    this.k2_1 = x;
    this.l2_1 = y;
  }
  protoOf(Offset).o2 = function (v) {
    return new Offset(this.k2_1 + v.k2_1, this.l2_1 + v.l2_1);
  };
  protoOf(Offset).m2 = function (v) {
    return new Offset(this.k2_1 - v.k2_1, this.l2_1 - v.l2_1);
  };
  protoOf(Offset).n2 = function (t) {
    return new Offset(this.k2_1 * t, this.l2_1 * t);
  };
  protoOf(Offset).r2 = function (t) {
    return new Offset(this.k2_1 / t, this.l2_1 / t);
  };
  protoOf(Offset).p2 = function () {
    // Inline function 'kotlin.math.sqrt' call
    var x = this.k2_1 * this.k2_1 + this.l2_1 * this.l2_1;
    return Math.sqrt(x);
  };
  function Rect(center, radius) {
    this.s2_1 = center;
    this.t2_1 = radius;
  }
  function Path() {
    this.q2_1 = StringBuilder_init_$Create$();
  }
  protoOf(Path).u2 = function (x, y) {
    // Inline function 'kotlin.math.round' call
    var x_0 = x * 100;
    var tmp$ret$0 = round(x_0);
    var tmp = this.q2_1.e1(tmp$ret$0 / 100).d1(_Char___init__impl__6a9atx(32));
    // Inline function 'kotlin.math.round' call
    var x_1 = y * 100;
    var tmp$ret$1 = round(x_1);
    tmp.e1(tmp$ret$1 / 100);
  };
  protoOf(Path).v2 = function (x, y) {
    this.q2_1.d1(_Char___init__impl__6a9atx(77));
    this.u2(x, y);
  };
  protoOf(Path).w2 = function (x, y) {
    this.q2_1.d1(_Char___init__impl__6a9atx(76));
    this.u2(x, y);
  };
  protoOf(Path).x2 = function (a, b, c, d, x, y) {
    this.q2_1.d1(_Char___init__impl__6a9atx(67));
    this.u2(a, b);
    this.q2_1.d1(_Char___init__impl__6a9atx(32));
    this.u2(c, d);
    this.q2_1.d1(_Char___init__impl__6a9atx(32));
    this.u2(x, y);
  };
  protoOf(Path).y2 = function () {
    this.q2_1.d1(_Char___init__impl__6a9atx(90));
  };
  protoOf(Path).z2 = function (rect, start, sweep, move) {
    var angle = (start + sweep) * 3.141592653589793 / 180;
    var r = rect.t2_1;
    this.q2_1.d1(_Char___init__impl__6a9atx(65));
    this.u2(r, r);
    var tmp;
    // Inline function 'kotlin.math.abs' call
    if (Math.abs(sweep) > 180) {
      tmp = ' 0 1 0 ';
    } else {
      tmp = ' 0 0 0 ';
    }
    this.q2_1.f1(tmp);
    // Inline function 'kotlin.math.cos' call
    var tmp$ret$1 = Math.cos(angle);
    var tmp_0 = rect.s2_1.k2_1 + r * tmp$ret$1;
    // Inline function 'kotlin.math.sin' call
    var tmp$ret$2 = Math.sin(angle);
    this.u2(tmp_0, rect.s2_1.l2_1 + r * tmp$ret$2);
  };
  function circlePath(_this__u8e3s4, c, r) {
    _init_properties_Wheel_kt__9rbecp();
    if (r <= 0.0)
      return Unit_instance;
    _this__u8e3s4.v2(c.k2_1 + r, c.l2_1);
    _this__u8e3s4.q2_1.d1(_Char___init__impl__6a9atx(65));
    _this__u8e3s4.u2(r, r);
    _this__u8e3s4.q2_1.f1(' 0 1 0 ');
    _this__u8e3s4.u2(c.k2_1 - r, c.l2_1);
    _this__u8e3s4.q2_1.d1(_Char___init__impl__6a9atx(65));
    _this__u8e3s4.u2(r, r);
    _this__u8e3s4.q2_1.f1(' 0 1 0 ');
    _this__u8e3s4.u2(c.k2_1 + r, c.l2_1);
    _this__u8e3s4.y2();
  }
  function wheelDiscRadius(start) {
    _init_properties_Wheel_kt__9rbecp();
    return start ? 25.5 * 1.25 : 25.5;
  }
  function tailShape(_this__u8e3s4, goo, last, radius, blob, r, stretch) {
    _init_properties_Wheel_kt__9rbecp();
    strand(_this__u8e3s4, goo, last, radius, blob, r, r, stretch, VOID, VOID, false);
    circlePath(_this__u8e3s4, blob, r);
  }
  function strand(_this__u8e3s4, goo, from, a, to, b, scale, stretch, lengthFraction, held, toLetter) {
    lengthFraction = lengthFraction === VOID ? 1.0 : lengthFraction;
    held = held === VOID ? -1.0 : held;
    toLetter = toLetter === VOID ? true : toLetter;
    _init_properties_Wheel_kt__9rbecp();
    var delta = to.m2(from);
    var distance = delta.p2();
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = 0.85 * scale;
    var ra = Math.max(a, b_0);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_1 = 0.85 * scale;
    var rb = Math.max(b, b_1);
    if (scale <= 0.0)
      return Unit_instance;
    // Inline function 'kotlin.math.abs' call
    var x = ra - rb;
    if (distance <= Math.abs(x)) {
      var tmp = ra > rb ? from : to;
      // Inline function 'kotlin.comparisons.maxOf' call
      var tmp$ret$3 = Math.max(ra, rb);
      return goo.a3(tmp, tmp$ret$3);
    }
    var axis = delta.r2(distance);
    var normal = new Offset(-axis.l2_1, axis.k2_1);
    var narrow = scale * (0.62 - 0.345 * coerceIn(stretch, 0.0, 1.0));
    var room = coerceIn(((distance - ra - rb) / scale - 1.9) / 0.65, 0.0, 1.0);
    var filling = held >= 0.0 && held < 1.0;
    var tmp_0;
    if (held >= 0.0) {
      tmp_0 = held;
    } else {
      // Inline function 'kotlin.math.pow' call
      var this_0 = coerceIn((lengthFraction - 0.96) / 0.04, 0.0, 1.0);
      tmp_0 = Math.pow(this_0, 3);
    }
    var recoil = tmp_0;
    var tmp_1;
    if (ra === rb && distance > ra + rb) {
      var tmp0 = filling && distance > 5.0 * ra ? 0.3 : 0.04;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_2 = room * recoil;
      tmp_1 = Math.max(tmp0, b_2);
    } else {
      tmp_1 = room * recoil;
    }
    var flare = tmp_1;
    var tangentCosine = (ra - rb) / distance;
    var tmp_2;
    if (lengthFraction === 1.0) {
      // Inline function 'kotlin.math.abs' call
      tmp_2 = 0.96 + 0.04 * Math.abs(tangentCosine);
    } else {
      tmp_2 = 1.0;
    }
    var common = tangentCosine * tmp_2;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_3 = 0.85 * (1.0 - narrow / ra);
    var ca = common + (Math.min(0.3, b_3) - common) * flare;
    var tmp_3 = -common;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_4 = 0.85 * (1.0 - narrow / rb);
    var cb = tmp_3 + (Math.min(0.3, b_4) + common) * flare;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = 1.0 - ca * ca;
    var sa = Math.sqrt(x_0);
    // Inline function 'kotlin.math.sqrt' call
    var x_1 = 1.0 - cb * cb;
    var sb = Math.sqrt(x_1);
    var left = ra * ca;
    var right = distance - rb * cb;
    var span = right - left;
    // Inline function 'kotlin.comparisons.maxOf' call
    if (span <= 0.001 * Math.max(ra, rb)) {
      var tmp_4 = ra > rb ? from : to;
      // Inline function 'kotlin.comparisons.maxOf' call
      var tmp$ret$12 = Math.max(ra, rb);
      return goo.a3(tmp_4, tmp$ret$12);
    }
    var middle = coerceIn((distance + (ra - rb) * (filling ? 0.5 : 1.0)) / 2.0, left + 0.3 * span, right - 0.3 * span);
    var ya = ra * sa;
    var yb = rb * sb;
    var slope = (yb - ya) / span;
    var shoulder = ya + slope * (middle - left);
    var neck = shoulder + (narrow - shoulder) * flare;
    var neckSlope = slope * (1.0 - flare);
    var shape = goo.b3(from, axis, distance, ra, rb, ca, cb);
    shape.l3_1 = toLetter;
    strand$half(middle, neck, flare, filling, ra, rb, neckSlope, goo, shape, 0, left, ya, -ca / sa);
    strand$half(middle, neck, flare, filling, ra, rb, neckSlope, goo, shape, 8, right, yb, cb / sb);
    var c = shape.m3_1;
    var start = strand$at(from, axis, normal, left, ya);
    var tmp0_0 = axis.l2_1;
    // Inline function 'kotlin.math.atan2' call
    var x_2 = axis.k2_1;
    var angle = Math.atan2(tmp0_0, x_2);
    var degrees = 180.0 / 3.141592653589793;
    _this__u8e3s4.v2(start.k2_1, start.l2_1);
    strand$curve(c, _this__u8e3s4, from, axis, normal, 0, 1.0, false);
    strand$curve(c, _this__u8e3s4, from, axis, normal, 8, 1.0, true);
    if (rb > b) {
      var tmp_5 = new Rect(to, rb);
      // Inline function 'kotlin.math.acos' call
      var tmp_6 = (angle - Math.acos(cb)) * degrees + 180.0;
      // Inline function 'kotlin.math.acos' call
      var tmp$ret$15 = Math.acos(cb);
      _this__u8e3s4.z2(tmp_5, tmp_6, 2.0 * tmp$ret$15 * degrees - 360.0, false);
    } else {
      // Inline function 'kotlin.let' call
      var it = strand$at(from, axis, normal, right, -yb);
      _this__u8e3s4.w2(it.k2_1, it.l2_1);
    }
    strand$curve(c, _this__u8e3s4, from, axis, normal, 8, -1.0, false);
    strand$curve(c, _this__u8e3s4, from, axis, normal, 0, -1.0, true);
    if (ra > a) {
      var tmp_7 = new Rect(from, ra);
      // Inline function 'kotlin.math.acos' call
      var tmp_8 = (angle - Math.acos(ca)) * degrees;
      // Inline function 'kotlin.math.acos' call
      var tmp$ret$19 = Math.acos(ca);
      _this__u8e3s4.z2(tmp_7, tmp_8, 2.0 * tmp$ret$19 * degrees - 360.0, false);
    } else if (flare === 0.0) {
      _this__u8e3s4.w2(from.k2_1, from.l2_1);
    }
    _this__u8e3s4.y2();
  }
  function GooShape() {
    this.c3_1 = 0.0;
    this.d3_1 = 0.0;
    this.e3_1 = 1.0;
    this.f3_1 = 0.0;
    this.g3_1 = 0.0;
    this.h3_1 = 0.0;
    this.i3_1 = 0.0;
    this.j3_1 = 0.0;
    this.k3_1 = 0.0;
    this.l3_1 = true;
    this.m3_1 = new Float32Array(16);
    this.n3_1 = new Float32Array(136);
    this.o3_1 = new Float32Array(544);
    this.p3_1 = new Float32Array(136);
    this.q3_1 = new Float32Array(136);
    this.r3_1 = booleanArray(136);
  }
  function bezier($this, c, i, t) {
    var u = 1.0 - t;
    $this.z1_1 = u * u * u * c[i] + 3.0 * u * u * t * c[i + 2 | 0] + 3.0 * u * t * t * c[i + 4 | 0] + t * t * t * c[i + 6 | 0];
    $this.a2_1 = u * u * u * c[i + 1 | 0] + 3.0 * u * u * t * c[i + 3 | 0] + 3.0 * u * t * t * c[i + 5 | 0] + t * t * t * c[i + 7 | 0];
    $this.b2_1 = 3.0 * (u * u * (c[i + 2 | 0] - c[i]) + 2.0 * u * t * (c[i + 4 | 0] - c[i + 2 | 0]) + t * t * (c[i + 6 | 0] - c[i + 4 | 0]));
    $this.c2_1 = 3.0 * (u * u * (c[i + 3 | 0] - c[i + 1 | 0]) + 2.0 * u * t * (c[i + 5 | 0] - c[i + 3 | 0]) + t * t * (c[i + 7 | 0] - c[i + 5 | 0]));
    $this.d2_1 = 6.0 * (u * (c[i + 4 | 0] - 2.0 * c[i + 2 | 0] + c[i]) + t * (c[i + 6 | 0] - 2.0 * c[i + 4 | 0] + c[i + 2 | 0]));
    $this.e2_1 = 6.0 * (u * (c[i + 5 | 0] - 2.0 * c[i + 3 | 0] + c[i + 1 | 0]) + t * (c[i + 7 | 0] - 2.0 * c[i + 5 | 0] + c[i + 3 | 0]));
  }
  function at($this, s, place) {
    var u = place < 0.0 ? place + 136 : place >= 136 ? place - 136 : place;
    var half = 40;
    var px = 0.0;
    var py = 0.0;
    var mx = 1.0;
    var my = 0.0;
    var b = u >= half && u < (half + 28 | 0);
    if (b || u >= 108 || s.g3_1 === 0.0) {
      var t = b ? (u - half) / 28 : coerceAtLeast((u - 136 + 28) / 28, 0.0);
      var angle = s.g3_1 === 0.0 ? -2.0 * 3.141592653589793 * u / 136 : b ? s.k3_1 * (1.0 - 2.0 * t) : -s.j3_1 + (2.0 * s.j3_1 - 2.0 * 3.141592653589793) * t;
      // Inline function 'kotlin.math.cos' call
      mx = Math.cos(angle);
      // Inline function 'kotlin.math.sin' call
      my = Math.sin(angle);
      px = (b ? s.g3_1 : 0.0) + (b ? s.i3_1 : s.h3_1) * mx;
      py = (b ? s.i3_1 : s.h3_1) * my;
    } else {
      var k = u < half ? u / 20 : (108 - u) / 20;
      var sign = u < half ? 1.0 : -1.0;
      bezier($this, s.m3_1, k <= 1.0 ? 0 : 8, k <= 1.0 ? k : 2.0 - k);
      // Inline function 'kotlin.math.sqrt' call
      var x = $this.b2_1 * $this.b2_1 + $this.c2_1 * $this.c2_1;
      var length = Math.sqrt(x) * ($this.b2_1 < 0.0 ? -1.0 : 1.0);
      px = $this.z1_1;
      py = sign * $this.a2_1;
      mx = -$this.c2_1 / length;
      my = sign * $this.b2_1 / length;
    }
    $this.v1_1 = s.c3_1 + s.e3_1 * px - s.f3_1 * py;
    $this.w1_1 = s.d3_1 + s.f3_1 * px + s.e3_1 * py;
    $this.x1_1 = s.e3_1 * mx - s.f3_1 * my;
    $this.y1_1 = s.f3_1 * mx + s.e3_1 * my;
  }
  function near($this, s, px, py, limit) {
    var qx = (px - s.c3_1) * s.e3_1 + (py - s.d3_1) * s.f3_1;
    var across = (py - s.d3_1) * s.e3_1 - (px - s.c3_1) * s.f3_1;
    // Inline function 'kotlin.math.abs' call
    var qy = Math.abs(across);
    var tmp0 = s.h3_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = s.i3_1;
    var most = Math.max(tmp0, b) + limit;
    if (qy > most || qx < -most || qx > s.g3_1 + most)
      return limit;
    // Inline function 'kotlin.math.sqrt' call
    var x = qx * qx + qy * qy;
    var da = Math.sqrt(x);
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = (qx - s.g3_1) * (qx - s.g3_1) + qy * qy;
    var db = Math.sqrt(x_0);
    var b_0 = db - s.i3_1 < da - s.h3_1;
    var best = b_0 ? db - s.i3_1 : da - s.h3_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = b_0 ? db : da;
    var d = Math.max(a, 1.0E-6);
    var mx = (b_0 ? qx - s.g3_1 : qx) / d;
    var my = qy / d;
    var c = s.m3_1;
    var tmp;
    var tmp_0;
    if (s.g3_1 > 0.0) {
      var tmp0_0 = c[0];
      // Inline function 'kotlin.comparisons.minOf' call
      var b_1 = c[8];
      tmp_0 = qx > Math.min(tmp0_0, b_1) - most;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp0_1 = c[1];
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_2 = c[9];
      var tmp_1 = qy - Math.max(tmp0_1, b_2);
      // Inline function 'kotlin.comparisons.minOf' call
      var a_0 = best;
      tmp = tmp_1 < Math.min(a_0, limit);
    } else {
      tmp = false;
    }
    if (tmp) {
      var i = qx < c[6] ? 0 : 8;
      var t = coerceIn((qx - c[i]) / (c[i + 6 | 0] - c[i]), 0.0, 1.0);
      var inductionVariable = 0;
      if (inductionVariable <= 5)
        $l$loop: do {
          var step = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          bezier($this, c, i, t);
          var speed = $this.b2_1 * $this.b2_1 + $this.c2_1 * $this.c2_1;
          var bend = speed - (qx - $this.z1_1) * $this.d2_1 - (qy - $this.a2_1) * $this.e2_1;
          var tmp_2 = (qx - $this.z1_1) * $this.b2_1 + (qy - $this.a2_1) * $this.c2_1;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_3 = 0.3 * speed;
          var move = tmp_2 / Math.max(bend, b_3);
          t = t + move;
          if (t > 1.0) {
            i = 8 - i | 0;
            t = coerceAtLeast(2.0 - t, 0.0);
          } else {
            // Inline function 'kotlin.math.abs' call
            if (Math.abs(move) < 0.002)
              break $l$loop;
          }
          t = coerceAtLeast(t, 0.0);
        }
         while (inductionVariable <= 5);
      if (t > 0.0) {
        bezier($this, c, i, t);
        // Inline function 'kotlin.math.sqrt' call
        var x_1 = $this.b2_1 * $this.b2_1 + $this.c2_1 * $this.c2_1;
        var length = Math.sqrt(x_1) * ($this.b2_1 < 0.0 ? -1.0 : 1.0);
        var along = ((qy - $this.a2_1) * $this.b2_1 - (qx - $this.z1_1) * $this.c2_1) / length;
        if (along < best) {
          best = along;
          mx = -$this.c2_1 / length;
          my = $this.b2_1 / length;
        }
      }
    }
    if (best >= limit)
      return limit;
    if (across < 0.0)
      my = -my;
    $this.f2_1 = s.e3_1 * mx - s.f3_1 * my;
    $this.g2_1 = s.f3_1 * mx + s.e3_1 * my;
    return best;
  }
  function passes($this, s, px, py, other) {
    var from = passes$foreign(other, px, py, $this, s.c3_1, s.d3_1, s.h3_1);
    var tmp;
    if (s.l3_1) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = passes$foreign(other, px, py, $this, s.c3_1 + s.e3_1 * s.g3_1, s.d3_1 + s.f3_1 * s.g3_1, s.i3_1);
      tmp = Math.max(from, b);
    } else {
      tmp = from;
    }
    return tmp;
  }
  function roll($this, i, place) {
    var s = $this.p1_1.l(i);
    at($this, s, place);
    $this.h2_1 = 0.0;
    $this.i2_1 = -1.0;
    $this.j2_1 = false;
    var inductionVariable = 0;
    var last = $this.q1_1;
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(j === i)) {
          var tmp = $this;
          var tmp0 = $this.h2_1;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = near($this, $this.p1_1.l(j), $this.v1_1, $this.w1_1, 0.0);
          tmp.h2_1 = Math.min(tmp0, b);
        }
      }
       while (inductionVariable < last);
    if ($this.h2_1 < -0.02)
      return Unit_instance;
    var r = $this.r1_1;
    var passed = 0.0;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 7)
      $l$loop_0: do {
        var step = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var least = r - 0.02;
        var mx = 0.0;
        var my = 0.0;
        var inductionVariable_1 = 0;
        var last_0 = $this.q1_1;
        if (inductionVariable_1 < last_0)
          do {
            var j_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (!(j_0 === i)) {
              var d = near($this, $this.p1_1.l(j_0), $this.v1_1 + r * $this.x1_1, $this.w1_1 + r * $this.y1_1, least);
              if (d < least && ($this.f2_1 * $this.x1_1 + $this.g2_1 * $this.y1_1 < 0.995 || d < r - 0.05 * $this.r1_1)) {
                least = d;
                mx = $this.f2_1;
                my = $this.g2_1;
                var tmp0_0 = passes($this, s, $this.v1_1, $this.w1_1, $this.p1_1.l(j_0));
                // Inline function 'kotlin.comparisons.maxOf' call
                var b_0 = passes($this, $this.p1_1.l(j_0), $this.v1_1 + r * $this.x1_1 - d * $this.f2_1, $this.w1_1 + r * $this.y1_1 - d * $this.g2_1, s);
                passed = Math.max(tmp0_0, b_0);
              }
            }
          }
           while (inductionVariable_1 < last_0);
        if (least >= r - 0.02)
          break $l$loop_0;
        var qx = r * $this.x1_1 - least * mx;
        var qy = r * $this.y1_1 - least * my;
        var along = qx * $this.x1_1 + qy * $this.y1_1;
        if (along <= 1.0E-6)
          break $l$loop_0;
        var tmp0_1 = r;
        // Inline function 'kotlin.comparisons.minOf' call
        var b_1 = (qx * qx + qy * qy) / (2.0 * along);
        r = Math.min(tmp0_1, b_1);
      }
       while (inductionVariable_0 <= 7);
    $this.h2_1 = r;
    $this.j2_1 = r > $this.r1_1 - 0.02;
    var k = 1.0 - (1.0 - 0.35) * passed;
    var small = k * 0.4019608 / 0.6911765 * $this.r1_1;
    var closed = k * 0.5171569 / 0.6911765 * $this.r1_1;
    var wide = k * 0.5661765 / 0.6911765 * $this.r1_1;
    var tmp_0 = $this;
    var tmp_1;
    if ($this.j2_1) {
      tmp_1 = r;
    } else if (r < wide) {
      tmp_1 = small * (r - closed) / (wide - closed);
    } else {
      var tmp_2 = r;
      var tmp_3 = wide - small;
      // Inline function 'kotlin.math.pow' call
      var this_0 = ($this.r1_1 - r) / ($this.r1_1 - wide);
      tmp_1 = tmp_2 - tmp_3 * Math.pow(this_0, 2);
    }
    tmp_0.i2_1 = tmp_1;
    if ($this.i2_1 < 0.15 * $this.r1_1)
      $this.i2_1 = -1.0;
  }
  function keep($this, r) {
    if (r <= 0.0)
      return Unit_instance;
    if (($this.t1_1 + 3 | 0) > $this.s1_1.length)
      $this.s1_1 = copyOf($this.s1_1, imul(2, $this.s1_1.length));
    var tmp = $this.s1_1;
    var _unary__edvuaz = $this.t1_1;
    $this.t1_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = $this.v1_1 + $this.h2_1 * $this.x1_1;
    var tmp_0 = $this.s1_1;
    var _unary__edvuaz_0 = $this.t1_1;
    $this.t1_1 = _unary__edvuaz_0 + 1 | 0;
    tmp_0[_unary__edvuaz_0] = $this.w1_1 + $this.h2_1 * $this.y1_1;
    var tmp_1 = $this.s1_1;
    var _unary__edvuaz_1 = $this.t1_1;
    $this.t1_1 = _unary__edvuaz_1 + 1 | 0;
    tmp_1[_unary__edvuaz_1] = r;
  }
  function put($this, s, k, place) {
    s.n3_1[k] = place;
    s.o3_1[imul(4, k)] = $this.v1_1;
    s.o3_1[imul(4, k) + 1 | 0] = $this.w1_1;
    s.o3_1[imul(4, k) + 2 | 0] = $this.x1_1;
    s.o3_1[imul(4, k) + 3 | 0] = $this.y1_1;
    s.p3_1[k] = $this.h2_1;
    s.q3_1[k] = $this.i2_1;
    s.r3_1[k] = $this.j2_1;
    if (!$this.j2_1) {
      keep($this, $this.i2_1);
    }
  }
  function edge($this, i, k) {
    var before = $this.p1_1.l(i).p3_1[k] >= 0.0 && !$this.p1_1.l(i).r3_1[k];
    var low = $this.p1_1.l(i).n3_1[k];
    var high = (k + 1 | 0) < 136 ? $this.p1_1.l(i).n3_1[k + 1 | 0] : $this.p1_1.l(i).n3_1[0] + 136;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 9)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var middle = (low + high) / 2.0;
        roll($this, i, middle);
        if (($this.h2_1 >= 0.0 && !$this.j2_1) === before)
          low = middle;
        else
          high = middle;
      }
       while (inductionVariable < 9);
    roll($this, i, before ? high : low);
    if ($this.h2_1 < 0.0) {
      roll($this, i, before ? low : high);
    }
  }
  function top($this, i, k) {
    var low = k - 0.5;
    var high = k + 0.5;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var third = (high - low) / 3.0;
        roll($this, i, low + third);
        var a = $this.h2_1;
        roll($this, i, high - third);
        if (a < $this.h2_1)
          low = low + third;
        else
          high = high - third;
      }
       while (inductionVariable < 12);
    roll($this, i, (low + high) / 2.0);
    if ($this.j2_1) {
      keep($this, $this.h2_1);
    } else if ($this.h2_1 >= $this.p1_1.l(i).p3_1[k]) {
      put($this, $this.p1_1.l(i), k, (low + high) / 2.0);
    }
  }
  function fill($this, path, i, k, n) {
    var s = $this.p1_1.l(i);
    var deep = 0.03 * $this.r1_1;
    var hx = 0.0;
    var hy = 0.0;
    var ux = 0.0;
    var uy = 0.0;
    var on = -1;
    var inductionVariable = 0;
    var last = n + 1 | 0;
    if (inductionVariable <= last)
      do {
        var m = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = (k + m | 0) % 136 | 0;
        if (1 <= m ? m <= n : false) {
          $this.v1_1 = s.o3_1[imul(4, e)];
          $this.w1_1 = s.o3_1[imul(4, e) + 1 | 0];
          $this.x1_1 = s.o3_1[imul(4, e) + 2 | 0];
          $this.y1_1 = s.o3_1[imul(4, e) + 3 | 0];
          $this.h2_1 = s.p3_1[e];
          $this.i2_1 = s.q3_1[e];
          $this.j2_1 = false;
        } else {
          edge($this, i, m === 0 ? e : ((e + 136 | 0) - 1 | 0) % 136 | 0);
        }
        $this.u1_1[imul(2, m)] = $this.v1_1 - deep * $this.x1_1;
        $this.u1_1[imul(2, m) + 1 | 0] = $this.w1_1 - deep * $this.y1_1;
        var h = 0.0;
        var hit = $this.j2_1 ? -2 : -1;
        if (!$this.j2_1) {
          h = $this.h2_1 + ($this.i2_1 < 0.0 ? 0.25 * $this.r1_1 : 0.0);
          var progression = step(until(0, $this.t1_1), 3);
          var inductionVariable_0 = progression.f_1;
          var last_0 = progression.g_1;
          var step_0 = progression.h_1;
          if (step_0 > 0 && inductionVariable_0 <= last_0 || (step_0 < 0 && last_0 <= inductionVariable_0))
            $l$loop: do {
              var b = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + step_0 | 0;
              var cx = $this.s1_1[b] - $this.v1_1;
              var cy = $this.s1_1[b + 1 | 0] - $this.w1_1;
              var along = cx * $this.x1_1 + cy * $this.y1_1;
              var chord = $this.s1_1[b + 2 | 0] * $this.s1_1[b + 2 | 0] - cx * cx - cy * cy + along * along;
              if (chord <= 0.0)
                continue $l$loop;
              // Inline function 'kotlin.math.sqrt' call
              var half = Math.sqrt(chord);
              if (along + half > 0.0 && along - half < h) {
                // Inline function 'kotlin.comparisons.maxOf' call
                var b_0 = along - half;
                h = Math.max(0.0, b_0);
                hit = b;
              }
            }
             while (!(b === last_0));
        }
        if (hit === -2)
          h = -3.0E-4 * $this.r1_1;
        $this.v1_1 = $this.v1_1 + h * $this.x1_1;
        $this.w1_1 = $this.w1_1 + h * $this.y1_1;
        var wx = -$this.x1_1;
        var wy = -$this.y1_1;
        if (hit >= 0) {
          wx = ($this.v1_1 - $this.s1_1[hit]) / $this.s1_1[hit + 2 | 0];
          wy = ($this.w1_1 - $this.s1_1[hit + 1 | 0]) / $this.s1_1[hit + 2 | 0];
        }
        if (m === 0) {
          path.v2($this.u1_1[0], $this.u1_1[1]);
          path.w2($this.v1_1, $this.w1_1);
        } else if (!(on === -1) && !(hit === -1)) {
          curve($this, path, hx, hy, ux, uy, $this.v1_1, $this.w1_1, wx, wy);
        } else {
          var tmp0 = on;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_1 = hit;
          if (Math.max(tmp0, b_1) >= 0) {
            var px = on >= 0 ? $this.v1_1 : hx;
            var py = on >= 0 ? $this.w1_1 : hy;
            var b_2 = nearest($this, px, py);
            // Inline function 'kotlin.math.sqrt' call
            var x = (px - $this.s1_1[b_2]) * (px - $this.s1_1[b_2]) + (py - $this.s1_1[b_2 + 1 | 0]) * (py - $this.s1_1[b_2 + 1 | 0]);
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_3 = Math.sqrt(x);
            var d = Math.max(1.0E-6, b_3);
            var vx = (px - $this.s1_1[b_2]) / d;
            var vy = (py - $this.s1_1[b_2 + 1 | 0]) / d;
            var fx = $this.s1_1[b_2] + $this.s1_1[b_2 + 2 | 0] * vx;
            var fy = $this.s1_1[b_2 + 1 | 0] + $this.s1_1[b_2 + 2 | 0] * vy;
            if (on >= 0) {
              curve($this, path, hx, hy, ux, uy, fx, fy, vx, vy);
            } else {
              path.w2(fx, fy);
              curve($this, path, fx, fy, vx, vy, $this.v1_1, $this.w1_1, wx, wy);
            }
          }
          path.w2($this.v1_1, $this.w1_1);
        }
        hx = $this.v1_1;
        hy = $this.w1_1;
        ux = wx;
        uy = wy;
        on = hit;
      }
       while (!(m === last));
    var inductionVariable_1 = n + 1 | 0;
    if (1 <= inductionVariable_1)
      do {
        var m_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + -1 | 0;
        path.w2($this.u1_1[imul(2, m_0)], $this.u1_1[imul(2, m_0) + 1 | 0]);
      }
       while (1 <= inductionVariable_1);
    path.y2();
  }
  function nearest($this, px, py) {
    var best = 0;
    var most = -1.0E9;
    var progression = step(until(0, $this.t1_1), 3);
    var inductionVariable = progression.f_1;
    var last = progression.g_1;
    var step_0 = progression.h_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var b = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        var tmp = $this.s1_1[b + 2 | 0];
        // Inline function 'kotlin.math.sqrt' call
        var x = (px - $this.s1_1[b]) * (px - $this.s1_1[b]) + (py - $this.s1_1[b + 1 | 0]) * (py - $this.s1_1[b + 1 | 0]);
        var reach = tmp - Math.sqrt(x);
        if (reach > most) {
          most = reach;
          best = b;
        }
      }
       while (!(b === last));
    return best;
  }
  function curve($this, path, px, py, ux, uy, x, y, wx, wy) {
    var dx = x - px;
    var dy = y - py;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = dx * dx + dy * dy;
    var tmp = Math.sqrt(x_0);
    // Inline function 'kotlin.math.sqrt' call
    var x_1 = (1.0 + coerceIn(ux * wx + uy * wy, -1.0, 1.0)) / 2.0;
    var handle = tmp / (1.5 + 1.5 * Math.sqrt(x_1));
    var a = uy * dx - ux * dy < 0.0 ? -handle : handle;
    var b = wy * dx - wx * dy < 0.0 ? -handle : handle;
    path.x2(px + a * uy, py - a * ux, x - b * wy, y + b * wx, x, y);
  }
  function passes$foreign($other, $px, $py, this$0, cx, cy, r) {
    if (passes$foreign$ends(cx, cy, $other.c3_1, $other.d3_1) || ($other.l3_1 && passes$foreign$ends(cx, cy, $other.c3_1 + $other.e3_1 * $other.g3_1, $other.d3_1 + $other.f3_1 * $other.g3_1)))
      return 0.0;
    // Inline function 'kotlin.math.sqrt' call
    var x = ($px - cx) * ($px - cx) + ($py - cy) * ($py - cy);
    var out = Math.sqrt(x) - r;
    return coerceIn(1.0 - out / (0.2 * this$0.r1_1), 0.0, 1.0);
  }
  function passes$foreign$ends($cx, $cy, x, y) {
    var tmp;
    // Inline function 'kotlin.math.abs' call
    var x_0 = x - $cx;
    if (Math.abs(x_0) < 1.0) {
      // Inline function 'kotlin.math.abs' call
      var x_1 = y - $cy;
      tmp = Math.abs(x_1) < 1.0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function join$blocked(s, k) {
    return s.p3_1[k % 136 | 0] >= 0.0 && !s.r3_1[k % 136 | 0];
  }
  function Goo() {
    this.p1_1 = ArrayList_init_$Create$();
    this.q1_1 = 0;
    this.r1_1 = 0.0;
    this.s1_1 = new Float32Array(96);
    this.t1_1 = 0;
    this.u1_1 = new Float32Array(276);
    this.v1_1 = 0.0;
    this.w1_1 = 0.0;
    this.x1_1 = 0.0;
    this.y1_1 = 0.0;
    this.z1_1 = 0.0;
    this.a2_1 = 0.0;
    this.b2_1 = 0.0;
    this.c2_1 = 0.0;
    this.d2_1 = 0.0;
    this.e2_1 = 0.0;
    this.f2_1 = 0.0;
    this.g2_1 = 0.0;
    this.h2_1 = 0.0;
    this.i2_1 = 0.0;
    this.j2_1 = false;
  }
  protoOf(Goo).b3 = function (from, axis, length, ra, rb, ca, cb) {
    if (this.q1_1 === this.p1_1.j()) {
      this.p1_1.x(new GooShape());
    }
    var _unary__edvuaz = this.q1_1;
    this.q1_1 = _unary__edvuaz + 1 | 0;
    var s = this.p1_1.l(_unary__edvuaz);
    s.c3_1 = from.k2_1;
    s.d3_1 = from.l2_1;
    s.e3_1 = axis.k2_1;
    s.f3_1 = axis.l2_1;
    s.g3_1 = length;
    s.l3_1 = true;
    s.h3_1 = ra;
    s.i3_1 = rb;
    var tmp = s;
    // Inline function 'kotlin.math.acos' call
    tmp.j3_1 = Math.acos(ca);
    var tmp_0 = s;
    var tmp_1 = 3.141592653589793;
    // Inline function 'kotlin.math.acos' call
    tmp_0.k3_1 = tmp_1 - Math.acos(cb);
    return s;
  };
  protoOf(Goo).a3 = function (center, r) {
    this.b3(center, new Offset(1.0, 0.0), 0.0, r, r, 1.0, 1.0);
  };
  protoOf(Goo).s3 = function (s, i, x0, y0, x1, y1, x2, y2, x3, y3) {
    var c = s.m3_1;
    c[i] = x0;
    c[i + 1 | 0] = y0;
    c[i + 2 | 0] = x1;
    c[i + 3 | 0] = y1;
    c[i + 4 | 0] = x2;
    c[i + 5 | 0] = y2;
    c[i + 6 | 0] = x3;
    c[i + 7 | 0] = y3;
  };
  protoOf(Goo).t3 = function (path) {
    if (this.q1_1 < 2)
      return Unit_instance;
    this.t1_1 = 0;
    var inductionVariable = 0;
    var last = this.q1_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var s = this.p1_1.l(i);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 136)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            roll(this, i, k);
            put(this, s, k, k);
          }
           while (inductionVariable_0 < 136);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 136)
          $l$loop_0: do {
            var k_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var next = (k_0 + 1 | 0) % 136 | 0;
            if (s.p3_1[k_0] >= 0.0 === s.p3_1[next] >= 0.0)
              continue $l$loop_0;
            var under = s.p3_1[k_0] < 0.0 ? k_0 : next;
            if (!s.r3_1[under === k_0 ? next : k_0])
              continue $l$loop_0;
            var low = s.n3_1[k_0];
            var high = next > 0 ? s.n3_1[next] : s.n3_1[0] + 136;
            // Inline function 'kotlin.repeat' call
            var inductionVariable_2 = 0;
            if (inductionVariable_2 < 9)
              do {
                var index = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var middle = (low + high) / 2.0;
                roll(this, i, middle);
                if (this.h2_1 < 0.0 === (under === k_0))
                  low = middle;
                else
                  high = middle;
              }
               while (inductionVariable_2 < 9);
            var place = under === k_0 ? high : low;
            roll(this, i, place);
            if (this.h2_1 >= 0.0 && !this.j2_1) {
              put(this, s, under, under === 0 && place > 1.0 ? place - 136 : place);
            }
          }
           while (inductionVariable_1 < 136);
        var inductionVariable_3 = 0;
        if (inductionVariable_3 < 136)
          do {
            var k_1 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var next_0 = (k_1 + 1 | 0) % 136 | 0;
            var tmp;
            var tmp_0;
            if (s.p3_1[k_1] >= 0.0 && s.p3_1[next_0] >= 0.0 && !s.r3_1[k_1] && !s.r3_1[next_0]) {
              var tmp0 = s.q3_1[k_1];
              // Inline function 'kotlin.comparisons.maxOf' call
              var b = s.q3_1[next_0];
              tmp_0 = Math.max(tmp0, b) > 0.0;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              // Inline function 'kotlin.math.abs' call
              var x = s.q3_1[k_1] - s.q3_1[next_0];
              tmp = Math.abs(x) > 0.04 * this.r1_1;
            } else {
              tmp = false;
            }
            if (tmp) {
              var to = next_0 > 0 ? s.n3_1[next_0] : s.n3_1[0] + 136;
              var inductionVariable_4 = 1;
              if (inductionVariable_4 <= 6)
                do {
                  var t = inductionVariable_4;
                  inductionVariable_4 = inductionVariable_4 + 1 | 0;
                  roll(this, i, s.n3_1[k_1] + (to - s.n3_1[k_1]) * t / 7.0);
                  keep(this, this.i2_1);
                }
                 while (inductionVariable_4 <= 6);
            }
            if (s.p3_1[k_1] >= 0.0 && s.p3_1[next_0] >= 0.0 && !(s.r3_1[k_1] === s.r3_1[next_0])) {
              edge(this, i, k_1);
              keep(this, this.h2_1);
            }
            var before = s.p3_1[((k_1 + 136 | 0) - 1 | 0) % 136 | 0];
            var tmp_1;
            var tmp_2 = s.p3_1[k_1];
            var tmp2 = s.p3_1[next_0];
            // Inline function 'kotlin.comparisons.maxOf' call
            var c = -0.2 * this.r1_1;
            if (tmp_2 >= Math.max(before, tmp2, c)) {
              tmp_1 = !s.r3_1[k_1];
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              top(this, i, k_1);
            }
          }
           while (inductionVariable_3 < 136);
      }
       while (inductionVariable < last);
    var inductionVariable_5 = 0;
    var last_0 = this.q1_1;
    if (inductionVariable_5 < last_0)
      do {
        var i_0 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var s_0 = this.p1_1.l(i_0);
        var inductionVariable_6 = 0;
        if (inductionVariable_6 < 136)
          do {
            var k_2 = inductionVariable_6;
            inductionVariable_6 = inductionVariable_6 + 1 | 0;
            if (!join$blocked(s_0, k_2) && join$blocked(s_0, k_2 + 1 | 0)) {
              var n = 1;
              while (join$blocked(s_0, (k_2 + n | 0) + 1 | 0)) {
                n = n + 1 | 0;
              }
              fill(this, path, i_0, k_2, n);
            }
          }
           while (inductionVariable_6 < 136);
      }
       while (inductionVariable_5 < last_0);
  };
  function joinPath(_this__u8e3s4, goo, ball) {
    _init_properties_Wheel_kt__9rbecp();
    goo.r1_1 = ball;
    goo.t3(_this__u8e3s4);
  }
  function strand$at($from, axis, normal, x, y) {
    return $from.o2(axis.n2(x)).o2(normal.n2(y));
  }
  function strand$half(middle, neck, flare, filling, ra, rb, neckSlope, $goo, shape, i, x, y, slopeAtRim) {
    var handle = (middle - x) / 3.0;
    var rim = y + (neck - y) / 3.0;
    var flat = neck + (y - neck) / 3.0;
    var back = handle;
    if (!(flare === 0.0)) {
      handle = (middle - x) * 0.34;
      var drop = -handle * slopeAtRim;
      back = handle * 1.4;
      var tmp;
      if ((flare === 1.0 || (filling && ra === rb)) && drop > 0.0) {
        var tmp_0 = handle;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = 0.75 * (y - neck) / drop;
        tmp = tmp_0 * Math.min(1.0, b);
      } else {
        tmp = handle;
      }
      var ahead = tmp;
      rim = y + ahead * slopeAtRim;
      var tmp_1 = neck - back * neckSlope;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = rim;
      var tmp_2 = Math.min(neck, b_0);
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_1 = rim;
      var tmp$ret$2 = Math.max(neck, b_1);
      flat = coerceIn(tmp_1, tmp_2, tmp$ret$2);
      handle = ahead;
    }
    $goo.s3(shape, i, x, y, x + handle, rim, middle - back, flat, middle, neck);
  }
  function strand$curve(c, $this_strand, $from, axis, normal, i, side, reverse) {
    var p = reverse ? strand$at($from, axis, normal, c[i], side * c[i + 1 | 0]) : strand$at($from, axis, normal, c[i + 6 | 0], side * c[i + 7 | 0]);
    var q = strand$at($from, axis, normal, c[i + 2 | 0], side * c[i + 3 | 0]);
    var r = strand$at($from, axis, normal, c[i + 4 | 0], side * c[i + 5 | 0]);
    if (reverse) {
      $this_strand.x2(r.k2_1, r.l2_1, q.k2_1, q.l2_1, p.k2_1, p.l2_1);
    } else {
      $this_strand.x2(q.k2_1, q.l2_1, r.k2_1, r.l2_1, p.k2_1, p.l2_1);
    }
  }
  var properties_initialized_Wheel_kt_fl1p4b;
  function _init_properties_Wheel_kt__9rbecp() {
    if (!properties_initialized_Wheel_kt_fl1p4b) {
      properties_initialized_Wheel_kt_fl1p4b = true;
      outlines = new Goo();
    }
  }
  //region block: init
  Unit_instance = new Unit();
  Companion_instance_0 = new Companion_0();
  Companion_instance_2 = new Companion_2();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    _.drawTrail = drawTrail;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));
