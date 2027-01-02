var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// ../../skills/platform/files/render/page-kit/kit.js
var U3 = Object.create;
var Ld = Object.defineProperty;
var H3 = Object.getOwnPropertyDescriptor;
var B3 = Object.getOwnPropertyNames;
var V3 = Object.getPrototypeOf;
var W3 = Object.prototype.hasOwnProperty;
var Rr = (e6, t) => () => (t || e6((t = { exports: {} }).exports, t), t.exports);
var Jm = (e6, t) => {
  for (var r in t) Ld(e6, r, { get: t[r], enumerable: true });
};
var Y3 = (e6, t, r, n) => {
  if (t && typeof t == "object" || typeof t == "function") for (let i of B3(t)) !W3.call(e6, i) && i !== r && Ld(e6, i, { get: () => t[i], enumerable: !(n = H3(t, i)) || n.enumerable });
  return e6;
};
var j = (e6, t, r) => (r = e6 != null ? U3(V3(e6)) : {}, Y3(t || !e6 || !e6.__esModule ? Ld(r, "default", { value: e6, enumerable: true }) : r, e6));
var dg = Rr((fe) => {
  "use strict";
  var ko = /* @__PURE__ */ Symbol.for("react.element"), q3 = /* @__PURE__ */ Symbol.for("react.portal"), G3 = /* @__PURE__ */ Symbol.for("react.fragment"), K3 = /* @__PURE__ */ Symbol.for("react.strict_mode"), X3 = /* @__PURE__ */ Symbol.for("react.profiler"), Q3 = /* @__PURE__ */ Symbol.for("react.provider"), Z3 = /* @__PURE__ */ Symbol.for("react.context"), J3 = /* @__PURE__ */ Symbol.for("react.forward_ref"), ek = /* @__PURE__ */ Symbol.for("react.suspense"), tk = /* @__PURE__ */ Symbol.for("react.memo"), rk = /* @__PURE__ */ Symbol.for("react.lazy"), eg = Symbol.iterator;
  function nk(e6) {
    return e6 === null || typeof e6 != "object" ? null : (e6 = eg && e6[eg] || e6["@@iterator"], typeof e6 == "function" ? e6 : null);
  }
  var ng = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, ig = Object.assign, ag = {};
  function ua(e6, t, r) {
    this.props = e6, this.context = t, this.refs = ag, this.updater = r || ng;
  }
  ua.prototype.isReactComponent = {};
  ua.prototype.setState = function(e6, t) {
    if (typeof e6 != "object" && typeof e6 != "function" && e6 != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e6, t, "setState");
  };
  ua.prototype.forceUpdate = function(e6) {
    this.updater.enqueueForceUpdate(this, e6, "forceUpdate");
  };
  function og() {
  }
  og.prototype = ua.prototype;
  function Pd(e6, t, r) {
    this.props = e6, this.context = t, this.refs = ag, this.updater = r || ng;
  }
  var _d = Pd.prototype = new og();
  _d.constructor = Pd;
  ig(_d, ua.prototype);
  _d.isPureReactComponent = true;
  var tg = Array.isArray, lg = Object.prototype.hasOwnProperty, Ad = { current: null }, sg = { key: true, ref: true, __self: true, __source: true };
  function ug(e6, t, r) {
    var n, i = {}, a = null, o = null;
    if (t != null) for (n in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (a = "" + t.key), t) lg.call(t, n) && !sg.hasOwnProperty(n) && (i[n] = t[n]);
    var l = arguments.length - 2;
    if (l === 1) i.children = r;
    else if (1 < l) {
      for (var s = Array(l), u = 0; u < l; u++) s[u] = arguments[u + 2];
      i.children = s;
    }
    if (e6 && e6.defaultProps) for (n in l = e6.defaultProps, l) i[n] === void 0 && (i[n] = l[n]);
    return { $$typeof: ko, type: e6, key: a, ref: o, props: i, _owner: Ad.current };
  }
  function ik(e6, t) {
    return { $$typeof: ko, type: e6.type, key: t, ref: e6.ref, props: e6.props, _owner: e6._owner };
  }
  function Td(e6) {
    return typeof e6 == "object" && e6 !== null && e6.$$typeof === ko;
  }
  function ak(e6) {
    var t = { "=": "=0", ":": "=2" };
    return "$" + e6.replace(/[=:]/g, function(r) {
      return t[r];
    });
  }
  var rg = /\/+/g;
  function Md(e6, t) {
    return typeof e6 == "object" && e6 !== null && e6.key != null ? ak("" + e6.key) : t.toString(36);
  }
  function ws(e6, t, r, n, i) {
    var a = typeof e6;
    (a === "undefined" || a === "boolean") && (e6 = null);
    var o = false;
    if (e6 === null) o = true;
    else switch (a) {
      case "string":
      case "number":
        o = true;
        break;
      case "object":
        switch (e6.$$typeof) {
          case ko:
          case q3:
            o = true;
        }
    }
    if (o) return o = e6, i = i(o), e6 = n === "" ? "." + Md(o, 0) : n, tg(i) ? (r = "", e6 != null && (r = e6.replace(rg, "$&/") + "/"), ws(i, t, r, "", function(u) {
      return u;
    })) : i != null && (Td(i) && (i = ik(i, r + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(rg, "$&/") + "/") + e6)), t.push(i)), 1;
    if (o = 0, n = n === "" ? "." : n + ":", tg(e6)) for (var l = 0; l < e6.length; l++) {
      a = e6[l];
      var s = n + Md(a, l);
      o += ws(a, t, r, s, i);
    }
    else if (s = nk(e6), typeof s == "function") for (e6 = s.call(e6), l = 0; !(a = e6.next()).done; ) a = a.value, s = n + Md(a, l++), o += ws(a, t, r, s, i);
    else if (a === "object") throw t = String(e6), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e6).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o;
  }
  function ys(e6, t, r) {
    if (e6 == null) return e6;
    var n = [], i = 0;
    return ws(e6, n, "", "", function(a) {
      return t.call(r, a, i++);
    }), n;
  }
  function ok(e6) {
    if (e6._status === -1) {
      var t = e6._result;
      t = t(), t.then(function(r) {
        (e6._status === 0 || e6._status === -1) && (e6._status = 1, e6._result = r);
      }, function(r) {
        (e6._status === 0 || e6._status === -1) && (e6._status = 2, e6._result = r);
      }), e6._status === -1 && (e6._status = 0, e6._result = t);
    }
    if (e6._status === 1) return e6._result.default;
    throw e6._result;
  }
  var Tt = { current: null }, xs = { transition: null }, lk = { ReactCurrentDispatcher: Tt, ReactCurrentBatchConfig: xs, ReactCurrentOwner: Ad };
  function cg() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  fe.Children = { map: ys, forEach: function(e6, t, r) {
    ys(e6, function() {
      t.apply(this, arguments);
    }, r);
  }, count: function(e6) {
    var t = 0;
    return ys(e6, function() {
      t++;
    }), t;
  }, toArray: function(e6) {
    return ys(e6, function(t) {
      return t;
    }) || [];
  }, only: function(e6) {
    if (!Td(e6)) throw Error("React.Children.only expected to receive a single React element child.");
    return e6;
  } };
  fe.Component = ua;
  fe.Fragment = G3;
  fe.Profiler = X3;
  fe.PureComponent = Pd;
  fe.StrictMode = K3;
  fe.Suspense = ek;
  fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lk;
  fe.act = cg;
  fe.cloneElement = function(e6, t, r) {
    if (e6 == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e6 + ".");
    var n = ig({}, e6.props), i = e6.key, a = e6.ref, o = e6._owner;
    if (t != null) {
      if (t.ref !== void 0 && (a = t.ref, o = Ad.current), t.key !== void 0 && (i = "" + t.key), e6.type && e6.type.defaultProps) var l = e6.type.defaultProps;
      for (s in t) lg.call(t, s) && !sg.hasOwnProperty(s) && (n[s] = t[s] === void 0 && l !== void 0 ? l[s] : t[s]);
    }
    var s = arguments.length - 2;
    if (s === 1) n.children = r;
    else if (1 < s) {
      l = Array(s);
      for (var u = 0; u < s; u++) l[u] = arguments[u + 2];
      n.children = l;
    }
    return { $$typeof: ko, type: e6.type, key: i, ref: a, props: n, _owner: o };
  };
  fe.createContext = function(e6) {
    return e6 = { $$typeof: Z3, _currentValue: e6, _currentValue2: e6, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e6.Provider = { $$typeof: Q3, _context: e6 }, e6.Consumer = e6;
  };
  fe.createElement = ug;
  fe.createFactory = function(e6) {
    var t = ug.bind(null, e6);
    return t.type = e6, t;
  };
  fe.createRef = function() {
    return { current: null };
  };
  fe.forwardRef = function(e6) {
    return { $$typeof: J3, render: e6 };
  };
  fe.isValidElement = Td;
  fe.lazy = function(e6) {
    return { $$typeof: rk, _payload: { _status: -1, _result: e6 }, _init: ok };
  };
  fe.memo = function(e6, t) {
    return { $$typeof: tk, type: e6, compare: t === void 0 ? null : t };
  };
  fe.startTransition = function(e6) {
    var t = xs.transition;
    xs.transition = {};
    try {
      e6();
    } finally {
      xs.transition = t;
    }
  };
  fe.unstable_act = cg;
  fe.useCallback = function(e6, t) {
    return Tt.current.useCallback(e6, t);
  };
  fe.useContext = function(e6) {
    return Tt.current.useContext(e6);
  };
  fe.useDebugValue = function() {
  };
  fe.useDeferredValue = function(e6) {
    return Tt.current.useDeferredValue(e6);
  };
  fe.useEffect = function(e6, t) {
    return Tt.current.useEffect(e6, t);
  };
  fe.useId = function() {
    return Tt.current.useId();
  };
  fe.useImperativeHandle = function(e6, t, r) {
    return Tt.current.useImperativeHandle(e6, t, r);
  };
  fe.useInsertionEffect = function(e6, t) {
    return Tt.current.useInsertionEffect(e6, t);
  };
  fe.useLayoutEffect = function(e6, t) {
    return Tt.current.useLayoutEffect(e6, t);
  };
  fe.useMemo = function(e6, t) {
    return Tt.current.useMemo(e6, t);
  };
  fe.useReducer = function(e6, t, r) {
    return Tt.current.useReducer(e6, t, r);
  };
  fe.useRef = function(e6) {
    return Tt.current.useRef(e6);
  };
  fe.useState = function(e6) {
    return Tt.current.useState(e6);
  };
  fe.useSyncExternalStore = function(e6, t, r) {
    return Tt.current.useSyncExternalStore(e6, t, r);
  };
  fe.useTransition = function() {
    return Tt.current.useTransition();
  };
  fe.version = "18.3.1";
});
var te = Rr((FN, fg) => {
  "use strict";
  fg.exports = dg();
});
var pg = Rr((bs) => {
  "use strict";
  var sk = te(), uk = /* @__PURE__ */ Symbol.for("react.element"), ck = /* @__PURE__ */ Symbol.for("react.fragment"), dk = Object.prototype.hasOwnProperty, fk = sk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, hk = { key: true, ref: true, __self: true, __source: true };
  function hg(e6, t, r) {
    var n, i = {}, a = null, o = null;
    r !== void 0 && (a = "" + r), t.key !== void 0 && (a = "" + t.key), t.ref !== void 0 && (o = t.ref);
    for (n in t) dk.call(t, n) && !hk.hasOwnProperty(n) && (i[n] = t[n]);
    if (e6 && e6.defaultProps) for (n in t = e6.defaultProps, t) i[n] === void 0 && (i[n] = t[n]);
    return { $$typeof: uk, type: e6, key: a, ref: o, props: i, _owner: fk.current };
  }
  bs.Fragment = ck;
  bs.jsx = hg;
  bs.jsxs = hg;
});
var be = Rr((zN, mg) => {
  "use strict";
  mg.exports = pg();
});
var Sg = Rr((De) => {
  "use strict";
  function Od(e6, t) {
    var r = e6.length;
    e6.push(t);
    e: for (; 0 < r; ) {
      var n = r - 1 >>> 1, i = e6[n];
      if (0 < ks(i, t)) e6[n] = t, e6[r] = i, r = n;
      else break e;
    }
  }
  function Sr(e6) {
    return e6.length === 0 ? null : e6[0];
  }
  function Rs(e6) {
    if (e6.length === 0) return null;
    var t = e6[0], r = e6.pop();
    if (r !== t) {
      e6[0] = r;
      e: for (var n = 0, i = e6.length, a = i >>> 1; n < a; ) {
        var o = 2 * (n + 1) - 1, l = e6[o], s = o + 1, u = e6[s];
        if (0 > ks(l, r)) s < i && 0 > ks(u, l) ? (e6[n] = u, e6[s] = r, n = s) : (e6[n] = l, e6[o] = r, n = o);
        else if (s < i && 0 > ks(u, r)) e6[n] = u, e6[s] = r, n = s;
        else break e;
      }
    }
    return t;
  }
  function ks(e6, t) {
    var r = e6.sortIndex - t.sortIndex;
    return r !== 0 ? r : e6.id - t.id;
  }
  typeof performance == "object" && typeof performance.now == "function" ? (gg = performance, De.unstable_now = function() {
    return gg.now();
  }) : (Fd = Date, vg = Fd.now(), De.unstable_now = function() {
    return Fd.now() - vg;
  });
  var gg, Fd, vg, jr = [], Tn = [], pk = 1, lr = null, xt = 3, Ss = false, Ei = false, Ro = false, xg = typeof setTimeout == "function" ? setTimeout : null, bg = typeof clearTimeout == "function" ? clearTimeout : null, yg = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function Id(e6) {
    for (var t = Sr(Tn); t !== null; ) {
      if (t.callback === null) Rs(Tn);
      else if (t.startTime <= e6) Rs(Tn), t.sortIndex = t.expirationTime, Od(jr, t);
      else break;
      t = Sr(Tn);
    }
  }
  function jd(e6) {
    if (Ro = false, Id(e6), !Ei) if (Sr(jr) !== null) Ei = true, Hd(Ud);
    else {
      var t = Sr(Tn);
      t !== null && Bd(jd, t.startTime - e6);
    }
  }
  function Ud(e6, t) {
    Ei = false, Ro && (Ro = false, bg(So), So = -1), Ss = true;
    var r = xt;
    try {
      for (Id(t), lr = Sr(jr); lr !== null && (!(lr.expirationTime > t) || e6 && !Rg()); ) {
        var n = lr.callback;
        if (typeof n == "function") {
          lr.callback = null, xt = lr.priorityLevel;
          var i = n(lr.expirationTime <= t);
          t = De.unstable_now(), typeof i == "function" ? lr.callback = i : lr === Sr(jr) && Rs(jr), Id(t);
        } else Rs(jr);
        lr = Sr(jr);
      }
      if (lr !== null) var a = true;
      else {
        var o = Sr(Tn);
        o !== null && Bd(jd, o.startTime - t), a = false;
      }
      return a;
    } finally {
      lr = null, xt = r, Ss = false;
    }
  }
  var Cs = false, Es = null, So = -1, kg = 5, Eg = -1;
  function Rg() {
    return !(De.unstable_now() - Eg < kg);
  }
  function $d() {
    if (Es !== null) {
      var e6 = De.unstable_now();
      Eg = e6;
      var t = true;
      try {
        t = Es(true, e6);
      } finally {
        t ? Eo() : (Cs = false, Es = null);
      }
    } else Cs = false;
  }
  var Eo;
  typeof yg == "function" ? Eo = function() {
    yg($d);
  } : typeof MessageChannel < "u" ? (zd = new MessageChannel(), wg = zd.port2, zd.port1.onmessage = $d, Eo = function() {
    wg.postMessage(null);
  }) : Eo = function() {
    xg($d, 0);
  };
  var zd, wg;
  function Hd(e6) {
    Es = e6, Cs || (Cs = true, Eo());
  }
  function Bd(e6, t) {
    So = xg(function() {
      e6(De.unstable_now());
    }, t);
  }
  De.unstable_IdlePriority = 5;
  De.unstable_ImmediatePriority = 1;
  De.unstable_LowPriority = 4;
  De.unstable_NormalPriority = 3;
  De.unstable_Profiling = null;
  De.unstable_UserBlockingPriority = 2;
  De.unstable_cancelCallback = function(e6) {
    e6.callback = null;
  };
  De.unstable_continueExecution = function() {
    Ei || Ss || (Ei = true, Hd(Ud));
  };
  De.unstable_forceFrameRate = function(e6) {
    0 > e6 || 125 < e6 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : kg = 0 < e6 ? Math.floor(1e3 / e6) : 5;
  };
  De.unstable_getCurrentPriorityLevel = function() {
    return xt;
  };
  De.unstable_getFirstCallbackNode = function() {
    return Sr(jr);
  };
  De.unstable_next = function(e6) {
    switch (xt) {
      case 1:
      case 2:
      case 3:
        var t = 3;
        break;
      default:
        t = xt;
    }
    var r = xt;
    xt = t;
    try {
      return e6();
    } finally {
      xt = r;
    }
  };
  De.unstable_pauseExecution = function() {
  };
  De.unstable_requestPaint = function() {
  };
  De.unstable_runWithPriority = function(e6, t) {
    switch (e6) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e6 = 3;
    }
    var r = xt;
    xt = e6;
    try {
      return t();
    } finally {
      xt = r;
    }
  };
  De.unstable_scheduleCallback = function(e6, t, r) {
    var n = De.unstable_now();
    switch (typeof r == "object" && r !== null ? (r = r.delay, r = typeof r == "number" && 0 < r ? n + r : n) : r = n, e6) {
      case 1:
        var i = -1;
        break;
      case 2:
        i = 250;
        break;
      case 5:
        i = 1073741823;
        break;
      case 4:
        i = 1e4;
        break;
      default:
        i = 5e3;
    }
    return i = r + i, e6 = { id: pk++, callback: t, priorityLevel: e6, startTime: r, expirationTime: i, sortIndex: -1 }, r > n ? (e6.sortIndex = r, Od(Tn, e6), Sr(jr) === null && e6 === Sr(Tn) && (Ro ? (bg(So), So = -1) : Ro = true, Bd(jd, r - n))) : (e6.sortIndex = i, Od(jr, e6), Ei || Ss || (Ei = true, Hd(Ud))), e6;
  };
  De.unstable_shouldYield = Rg;
  De.unstable_wrapCallback = function(e6) {
    var t = xt;
    return function() {
      var r = xt;
      xt = t;
      try {
        return e6.apply(this, arguments);
      } finally {
        xt = r;
      }
    };
  };
});
var Dg = Rr((IN, Cg) => {
  "use strict";
  Cg.exports = Sg();
});
var Py = Rr((rr) => {
  "use strict";
  var mk = te(), er = Dg();
  function O(e10) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e10, r = 1; r < arguments.length; r++) t += "&args[]=" + encodeURIComponent(arguments[r]);
    return "Minified React error #" + e10 + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var Tv = /* @__PURE__ */ new Set(), qo = {};
  function $i(e10, t) {
    Ma(e10, t), Ma(e10 + "Capture", t);
  }
  function Ma(e10, t) {
    for (qo[e10] = t, e10 = 0; e10 < t.length; e10++) Tv.add(t[e10]);
  }
  var dn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hf = Object.prototype.hasOwnProperty, gk = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ng = {}, Lg = {};
  function vk(e10) {
    return hf.call(Lg, e10) ? true : hf.call(Ng, e10) ? false : gk.test(e10) ? Lg[e10] = true : (Ng[e10] = true, false);
  }
  function yk(e10, t, r, n) {
    if (r !== null && r.type === 0) return false;
    switch (typeof t) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        return n ? false : r !== null ? !r.acceptsBooleans : (e10 = e10.toLowerCase().slice(0, 5), e10 !== "data-" && e10 !== "aria-");
      default:
        return false;
    }
  }
  function wk(e10, t, r, n) {
    if (t === null || typeof t > "u" || yk(e10, t, r, n)) return true;
    if (n) return false;
    if (r !== null) switch (r.type) {
      case 3:
        return !t;
      case 4:
        return t === false;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return false;
  }
  function zt(e10, t, r, n, i, a, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = n, this.attributeNamespace = i, this.mustUseProperty = r, this.propertyName = e10, this.type = t, this.sanitizeURL = a, this.removeEmptyString = o;
  }
  var pt = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e10) {
    pt[e10] = new zt(e10, 0, false, e10, null, false, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e10) {
    var t = e10[0];
    pt[t] = new zt(t, 1, false, e10[1], null, false, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e10) {
    pt[e10] = new zt(e10, 2, false, e10.toLowerCase(), null, false, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e10) {
    pt[e10] = new zt(e10, 2, false, e10, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e10) {
    pt[e10] = new zt(e10, 3, false, e10.toLowerCase(), null, false, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(e10) {
    pt[e10] = new zt(e10, 3, true, e10, null, false, false);
  });
  ["capture", "download"].forEach(function(e10) {
    pt[e10] = new zt(e10, 4, false, e10, null, false, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(e10) {
    pt[e10] = new zt(e10, 6, false, e10, null, false, false);
  });
  ["rowSpan", "start"].forEach(function(e10) {
    pt[e10] = new zt(e10, 5, false, e10.toLowerCase(), null, false, false);
  });
  var ah = /[\-:]([a-z])/g;
  function oh(e10) {
    return e10[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e10) {
    var t = e10.replace(ah, oh);
    pt[t] = new zt(t, 1, false, e10, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e10) {
    var t = e10.replace(ah, oh);
    pt[t] = new zt(t, 1, false, e10, "http://www.w3.org/1999/xlink", false, false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(e10) {
    var t = e10.replace(ah, oh);
    pt[t] = new zt(t, 1, false, e10, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(e10) {
    pt[e10] = new zt(e10, 1, false, e10.toLowerCase(), null, false, false);
  });
  pt.xlinkHref = new zt("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  ["src", "href", "action", "formAction"].forEach(function(e10) {
    pt[e10] = new zt(e10, 1, false, e10.toLowerCase(), null, true, true);
  });
  function lh(e10, t, r, n) {
    var i = pt.hasOwnProperty(t) ? pt[t] : null;
    (i !== null ? i.type !== 0 : n || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (wk(t, r, i, n) && (r = null), n || i === null ? vk(t) && (r === null ? e10.removeAttribute(t) : e10.setAttribute(t, "" + r)) : i.mustUseProperty ? e10[i.propertyName] = r === null ? i.type === 3 ? false : "" : r : (t = i.attributeName, n = i.attributeNamespace, r === null ? e10.removeAttribute(t) : (i = i.type, r = i === 3 || i === 4 && r === true ? "" : "" + r, n ? e10.setAttributeNS(n, t, r) : e10.setAttribute(t, r))));
  }
  var mn = mk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ds = /* @__PURE__ */ Symbol.for("react.element"), fa = /* @__PURE__ */ Symbol.for("react.portal"), ha = /* @__PURE__ */ Symbol.for("react.fragment"), sh = /* @__PURE__ */ Symbol.for("react.strict_mode"), pf = /* @__PURE__ */ Symbol.for("react.profiler"), Fv = /* @__PURE__ */ Symbol.for("react.provider"), $v = /* @__PURE__ */ Symbol.for("react.context"), uh = /* @__PURE__ */ Symbol.for("react.forward_ref"), mf = /* @__PURE__ */ Symbol.for("react.suspense"), gf = /* @__PURE__ */ Symbol.for("react.suspense_list"), ch = /* @__PURE__ */ Symbol.for("react.memo"), $n = /* @__PURE__ */ Symbol.for("react.lazy"), zv = /* @__PURE__ */ Symbol.for("react.offscreen"), Mg = Symbol.iterator;
  function Co(e10) {
    return e10 === null || typeof e10 != "object" ? null : (e10 = Mg && e10[Mg] || e10["@@iterator"], typeof e10 == "function" ? e10 : null);
  }
  var je = Object.assign, Vd;
  function To(e10) {
    if (Vd === void 0) try {
      throw Error();
    } catch (r) {
      var t = r.stack.trim().match(/\n( *(at )?)/);
      Vd = t && t[1] || "";
    }
    return `
` + Vd + e10;
  }
  var Wd = false;
  function Yd(e10, t) {
    if (!e10 || Wd) return "";
    Wd = true;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var n = u;
        }
        Reflect.construct(e10, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          n = u;
        }
        e10.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (u) {
          n = u;
        }
        e10();
      }
    } catch (u) {
      if (u && n && typeof u.stack == "string") {
        for (var i = u.stack.split(`
`), a = n.stack.split(`
`), o = i.length - 1, l = a.length - 1; 1 <= o && 0 <= l && i[o] !== a[l]; ) l--;
        for (; 1 <= o && 0 <= l; o--, l--) if (i[o] !== a[l]) {
          if (o !== 1 || l !== 1) do
            if (o--, l--, 0 > l || i[o] !== a[l]) {
              var s = `
` + i[o].replace(" at new ", " at ");
              return e10.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e10.displayName)), s;
            }
          while (1 <= o && 0 <= l);
          break;
        }
      }
    } finally {
      Wd = false, Error.prepareStackTrace = r;
    }
    return (e10 = e10 ? e10.displayName || e10.name : "") ? To(e10) : "";
  }
  function xk(e10) {
    switch (e10.tag) {
      case 5:
        return To(e10.type);
      case 16:
        return To("Lazy");
      case 13:
        return To("Suspense");
      case 19:
        return To("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e10 = Yd(e10.type, false), e10;
      case 11:
        return e10 = Yd(e10.type.render, false), e10;
      case 1:
        return e10 = Yd(e10.type, true), e10;
      default:
        return "";
    }
  }
  function vf(e10) {
    if (e10 == null) return null;
    if (typeof e10 == "function") return e10.displayName || e10.name || null;
    if (typeof e10 == "string") return e10;
    switch (e10) {
      case ha:
        return "Fragment";
      case fa:
        return "Portal";
      case pf:
        return "Profiler";
      case sh:
        return "StrictMode";
      case mf:
        return "Suspense";
      case gf:
        return "SuspenseList";
    }
    if (typeof e10 == "object") switch (e10.$$typeof) {
      case $v:
        return (e10.displayName || "Context") + ".Consumer";
      case Fv:
        return (e10._context.displayName || "Context") + ".Provider";
      case uh:
        var t = e10.render;
        return e10 = e10.displayName, e10 || (e10 = t.displayName || t.name || "", e10 = e10 !== "" ? "ForwardRef(" + e10 + ")" : "ForwardRef"), e10;
      case ch:
        return t = e10.displayName || null, t !== null ? t : vf(e10.type) || "Memo";
      case $n:
        t = e10._payload, e10 = e10._init;
        try {
          return vf(e10(t));
        } catch {
        }
    }
    return null;
  }
  function bk(e10) {
    var t = e10.type;
    switch (e10.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e10 = t.render, e10 = e10.displayName || e10.name || "", t.displayName || (e10 !== "" ? "ForwardRef(" + e10 + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return vf(t);
      case 8:
        return t === sh ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function Xn(e10) {
    switch (typeof e10) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e10;
      case "object":
        return e10;
      default:
        return "";
    }
  }
  function Ov(e10) {
    var t = e10.type;
    return (e10 = e10.nodeName) && e10.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function kk(e10) {
    var t = Ov(e10) ? "checked" : "value", r = Object.getOwnPropertyDescriptor(e10.constructor.prototype, t), n = "" + e10[t];
    if (!e10.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var i = r.get, a = r.set;
      return Object.defineProperty(e10, t, { configurable: true, get: function() {
        return i.call(this);
      }, set: function(o) {
        n = "" + o, a.call(this, o);
      } }), Object.defineProperty(e10, t, { enumerable: r.enumerable }), { getValue: function() {
        return n;
      }, setValue: function(o) {
        n = "" + o;
      }, stopTracking: function() {
        e10._valueTracker = null, delete e10[t];
      } };
    }
  }
  function Ns(e10) {
    e10._valueTracker || (e10._valueTracker = kk(e10));
  }
  function Iv(e10) {
    if (!e10) return false;
    var t = e10._valueTracker;
    if (!t) return true;
    var r = t.getValue(), n = "";
    return e10 && (n = Ov(e10) ? e10.checked ? "true" : "false" : e10.value), e10 = n, e10 !== r ? (t.setValue(e10), true) : false;
  }
  function ru(e10) {
    if (e10 = e10 || (typeof document < "u" ? document : void 0), typeof e10 > "u") return null;
    try {
      return e10.activeElement || e10.body;
    } catch {
      return e10.body;
    }
  }
  function yf(e10, t) {
    var r = t.checked;
    return je({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: r ?? e10._wrapperState.initialChecked });
  }
  function Pg(e10, t) {
    var r = t.defaultValue == null ? "" : t.defaultValue, n = t.checked != null ? t.checked : t.defaultChecked;
    r = Xn(t.value != null ? t.value : r), e10._wrapperState = { initialChecked: n, initialValue: r, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function jv(e10, t) {
    t = t.checked, t != null && lh(e10, "checked", t, false);
  }
  function wf(e10, t) {
    jv(e10, t);
    var r = Xn(t.value), n = t.type;
    if (r != null) n === "number" ? (r === 0 && e10.value === "" || e10.value != r) && (e10.value = "" + r) : e10.value !== "" + r && (e10.value = "" + r);
    else if (n === "submit" || n === "reset") {
      e10.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? xf(e10, t.type, r) : t.hasOwnProperty("defaultValue") && xf(e10, t.type, Xn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e10.defaultChecked = !!t.defaultChecked);
  }
  function _g(e10, t, r) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var n = t.type;
      if (!(n !== "submit" && n !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e10._wrapperState.initialValue, r || t === e10.value || (e10.value = t), e10.defaultValue = t;
    }
    r = e10.name, r !== "" && (e10.name = ""), e10.defaultChecked = !!e10._wrapperState.initialChecked, r !== "" && (e10.name = r);
  }
  function xf(e10, t, r) {
    (t !== "number" || ru(e10.ownerDocument) !== e10) && (r == null ? e10.defaultValue = "" + e10._wrapperState.initialValue : e10.defaultValue !== "" + r && (e10.defaultValue = "" + r));
  }
  var Fo = Array.isArray;
  function Ra(e10, t, r, n) {
    if (e10 = e10.options, t) {
      t = {};
      for (var i = 0; i < r.length; i++) t["$" + r[i]] = true;
      for (r = 0; r < e10.length; r++) i = t.hasOwnProperty("$" + e10[r].value), e10[r].selected !== i && (e10[r].selected = i), i && n && (e10[r].defaultSelected = true);
    } else {
      for (r = "" + Xn(r), t = null, i = 0; i < e10.length; i++) {
        if (e10[i].value === r) {
          e10[i].selected = true, n && (e10[i].defaultSelected = true);
          return;
        }
        t !== null || e10[i].disabled || (t = e10[i]);
      }
      t !== null && (t.selected = true);
    }
  }
  function bf(e10, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(O(91));
    return je({}, t, { value: void 0, defaultValue: void 0, children: "" + e10._wrapperState.initialValue });
  }
  function Ag(e10, t) {
    var r = t.value;
    if (r == null) {
      if (r = t.children, t = t.defaultValue, r != null) {
        if (t != null) throw Error(O(92));
        if (Fo(r)) {
          if (1 < r.length) throw Error(O(93));
          r = r[0];
        }
        t = r;
      }
      t == null && (t = ""), r = t;
    }
    e10._wrapperState = { initialValue: Xn(r) };
  }
  function Uv(e10, t) {
    var r = Xn(t.value), n = Xn(t.defaultValue);
    r != null && (r = "" + r, r !== e10.value && (e10.value = r), t.defaultValue == null && e10.defaultValue !== r && (e10.defaultValue = r)), n != null && (e10.defaultValue = "" + n);
  }
  function Tg(e10) {
    var t = e10.textContent;
    t === e10._wrapperState.initialValue && t !== "" && t !== null && (e10.value = t);
  }
  function Hv(e10) {
    switch (e10) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function kf(e10, t) {
    return e10 == null || e10 === "http://www.w3.org/1999/xhtml" ? Hv(t) : e10 === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e10;
  }
  var Ls, Bv = (function(e10) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, r, n, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e10(t, r, n, i);
      });
    } : e10;
  })(function(e10, t) {
    if (e10.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e10) e10.innerHTML = t;
    else {
      for (Ls = Ls || document.createElement("div"), Ls.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ls.firstChild; e10.firstChild; ) e10.removeChild(e10.firstChild);
      for (; t.firstChild; ) e10.appendChild(t.firstChild);
    }
  });
  function Go(e10, t) {
    if (t) {
      var r = e10.firstChild;
      if (r && r === e10.lastChild && r.nodeType === 3) {
        r.nodeValue = t;
        return;
      }
    }
    e10.textContent = t;
  }
  var Oo = { animationIterationCount: true, aspectRatio: true, borderImageOutset: true, borderImageSlice: true, borderImageWidth: true, boxFlex: true, boxFlexGroup: true, boxOrdinalGroup: true, columnCount: true, columns: true, flex: true, flexGrow: true, flexPositive: true, flexShrink: true, flexNegative: true, flexOrder: true, gridArea: true, gridRow: true, gridRowEnd: true, gridRowSpan: true, gridRowStart: true, gridColumn: true, gridColumnEnd: true, gridColumnSpan: true, gridColumnStart: true, fontWeight: true, lineClamp: true, lineHeight: true, opacity: true, order: true, orphans: true, tabSize: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, strokeOpacity: true, strokeWidth: true }, Ek = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Oo).forEach(function(e10) {
    Ek.forEach(function(t) {
      t = t + e10.charAt(0).toUpperCase() + e10.substring(1), Oo[t] = Oo[e10];
    });
  });
  function Vv(e10, t, r) {
    return t == null || typeof t == "boolean" || t === "" ? "" : r || typeof t != "number" || t === 0 || Oo.hasOwnProperty(e10) && Oo[e10] ? ("" + t).trim() : t + "px";
  }
  function Wv(e10, t) {
    e10 = e10.style;
    for (var r in t) if (t.hasOwnProperty(r)) {
      var n = r.indexOf("--") === 0, i = Vv(r, t[r], n);
      r === "float" && (r = "cssFloat"), n ? e10.setProperty(r, i) : e10[r] = i;
    }
  }
  var Rk = je({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
  function Ef(e10, t) {
    if (t) {
      if (Rk[e10] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(O(137, e10));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(O(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(O(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(O(62));
    }
  }
  function Rf(e10, t) {
    if (e10.indexOf("-") === -1) return typeof t.is == "string";
    switch (e10) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var Sf = null;
  function dh(e10) {
    return e10 = e10.target || e10.srcElement || window, e10.correspondingUseElement && (e10 = e10.correspondingUseElement), e10.nodeType === 3 ? e10.parentNode : e10;
  }
  var Cf = null, Sa = null, Ca = null;
  function Fg(e10) {
    if (e10 = fl(e10)) {
      if (typeof Cf != "function") throw Error(O(280));
      var t = e10.stateNode;
      t && (t = Mu(t), Cf(e10.stateNode, e10.type, t));
    }
  }
  function Yv(e10) {
    Sa ? Ca ? Ca.push(e10) : Ca = [e10] : Sa = e10;
  }
  function qv() {
    if (Sa) {
      var e10 = Sa, t = Ca;
      if (Ca = Sa = null, Fg(e10), t) for (e10 = 0; e10 < t.length; e10++) Fg(t[e10]);
    }
  }
  function Gv(e10, t) {
    return e10(t);
  }
  function Kv() {
  }
  var qd = false;
  function Xv(e10, t, r) {
    if (qd) return e10(t, r);
    qd = true;
    try {
      return Gv(e10, t, r);
    } finally {
      qd = false, (Sa !== null || Ca !== null) && (Kv(), qv());
    }
  }
  function Ko(e10, t) {
    var r = e10.stateNode;
    if (r === null) return null;
    var n = Mu(r);
    if (n === null) return null;
    r = n[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (e10 = e10.type, n = !(e10 === "button" || e10 === "input" || e10 === "select" || e10 === "textarea")), e10 = !n;
        break e;
      default:
        e10 = false;
    }
    if (e10) return null;
    if (r && typeof r != "function") throw Error(O(231, t, typeof r));
    return r;
  }
  var Df = false;
  if (dn) try {
    ca = {}, Object.defineProperty(ca, "passive", { get: function() {
      Df = true;
    } }), window.addEventListener("test", ca, ca), window.removeEventListener("test", ca, ca);
  } catch {
    Df = false;
  }
  var ca;
  function Sk(e10, t, r, n, i, a, o, l, s) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(r, u);
    } catch (c) {
      this.onError(c);
    }
  }
  var Io = false, nu = null, iu = false, Nf = null, Ck = { onError: function(e10) {
    Io = true, nu = e10;
  } };
  function Dk(e10, t, r, n, i, a, o, l, s) {
    Io = false, nu = null, Sk.apply(Ck, arguments);
  }
  function Nk(e10, t, r, n, i, a, o, l, s) {
    if (Dk.apply(this, arguments), Io) {
      if (Io) {
        var u = nu;
        Io = false, nu = null;
      } else throw Error(O(198));
      iu || (iu = true, Nf = u);
    }
  }
  function zi(e10) {
    var t = e10, r = e10;
    if (e10.alternate) for (; t.return; ) t = t.return;
    else {
      e10 = t;
      do
        t = e10, (t.flags & 4098) !== 0 && (r = t.return), e10 = t.return;
      while (e10);
    }
    return t.tag === 3 ? r : null;
  }
  function Qv(e10) {
    if (e10.tag === 13) {
      var t = e10.memoizedState;
      if (t === null && (e10 = e10.alternate, e10 !== null && (t = e10.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function $g(e10) {
    if (zi(e10) !== e10) throw Error(O(188));
  }
  function Lk(e10) {
    var t = e10.alternate;
    if (!t) {
      if (t = zi(e10), t === null) throw Error(O(188));
      return t !== e10 ? null : e10;
    }
    for (var r = e10, n = t; ; ) {
      var i = r.return;
      if (i === null) break;
      var a = i.alternate;
      if (a === null) {
        if (n = i.return, n !== null) {
          r = n;
          continue;
        }
        break;
      }
      if (i.child === a.child) {
        for (a = i.child; a; ) {
          if (a === r) return $g(i), e10;
          if (a === n) return $g(i), t;
          a = a.sibling;
        }
        throw Error(O(188));
      }
      if (r.return !== n.return) r = i, n = a;
      else {
        for (var o = false, l = i.child; l; ) {
          if (l === r) {
            o = true, r = i, n = a;
            break;
          }
          if (l === n) {
            o = true, n = i, r = a;
            break;
          }
          l = l.sibling;
        }
        if (!o) {
          for (l = a.child; l; ) {
            if (l === r) {
              o = true, r = a, n = i;
              break;
            }
            if (l === n) {
              o = true, n = a, r = i;
              break;
            }
            l = l.sibling;
          }
          if (!o) throw Error(O(189));
        }
      }
      if (r.alternate !== n) throw Error(O(190));
    }
    if (r.tag !== 3) throw Error(O(188));
    return r.stateNode.current === r ? e10 : t;
  }
  function Zv(e10) {
    return e10 = Lk(e10), e10 !== null ? Jv(e10) : null;
  }
  function Jv(e10) {
    if (e10.tag === 5 || e10.tag === 6) return e10;
    for (e10 = e10.child; e10 !== null; ) {
      var t = Jv(e10);
      if (t !== null) return t;
      e10 = e10.sibling;
    }
    return null;
  }
  var e1 = er.unstable_scheduleCallback, zg = er.unstable_cancelCallback, Mk = er.unstable_shouldYield, Pk = er.unstable_requestPaint, qe = er.unstable_now, _k = er.unstable_getCurrentPriorityLevel, fh = er.unstable_ImmediatePriority, t1 = er.unstable_UserBlockingPriority, au = er.unstable_NormalPriority, Ak = er.unstable_LowPriority, r1 = er.unstable_IdlePriority, Cu = null, Vr = null;
  function Tk(e10) {
    if (Vr && typeof Vr.onCommitFiberRoot == "function") try {
      Vr.onCommitFiberRoot(Cu, e10, void 0, (e10.current.flags & 128) === 128);
    } catch {
    }
  }
  var Mr = Math.clz32 ? Math.clz32 : zk, Fk = Math.log, $k = Math.LN2;
  function zk(e10) {
    return e10 >>>= 0, e10 === 0 ? 32 : 31 - (Fk(e10) / $k | 0) | 0;
  }
  var Ms = 64, Ps = 4194304;
  function $o(e10) {
    switch (e10 & -e10) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e10 & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e10 & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e10;
    }
  }
  function ou(e10, t) {
    var r = e10.pendingLanes;
    if (r === 0) return 0;
    var n = 0, i = e10.suspendedLanes, a = e10.pingedLanes, o = r & 268435455;
    if (o !== 0) {
      var l = o & ~i;
      l !== 0 ? n = $o(l) : (a &= o, a !== 0 && (n = $o(a)));
    } else o = r & ~i, o !== 0 ? n = $o(o) : a !== 0 && (n = $o(a));
    if (n === 0) return 0;
    if (t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, a = t & -t, i >= a || i === 16 && (a & 4194240) !== 0)) return t;
    if ((n & 4) !== 0 && (n |= r & 16), t = e10.entangledLanes, t !== 0) for (e10 = e10.entanglements, t &= n; 0 < t; ) r = 31 - Mr(t), i = 1 << r, n |= e10[r], t &= ~i;
    return n;
  }
  function Ok(e10, t) {
    switch (e10) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ik(e10, t) {
    for (var r = e10.suspendedLanes, n = e10.pingedLanes, i = e10.expirationTimes, a = e10.pendingLanes; 0 < a; ) {
      var o = 31 - Mr(a), l = 1 << o, s = i[o];
      s === -1 ? ((l & r) === 0 || (l & n) !== 0) && (i[o] = Ok(l, t)) : s <= t && (e10.expiredLanes |= l), a &= ~l;
    }
  }
  function Lf(e10) {
    return e10 = e10.pendingLanes & -1073741825, e10 !== 0 ? e10 : e10 & 1073741824 ? 1073741824 : 0;
  }
  function n1() {
    var e10 = Ms;
    return Ms <<= 1, (Ms & 4194240) === 0 && (Ms = 64), e10;
  }
  function Gd(e10) {
    for (var t = [], r = 0; 31 > r; r++) t.push(e10);
    return t;
  }
  function cl(e10, t, r) {
    e10.pendingLanes |= t, t !== 536870912 && (e10.suspendedLanes = 0, e10.pingedLanes = 0), e10 = e10.eventTimes, t = 31 - Mr(t), e10[t] = r;
  }
  function jk(e10, t) {
    var r = e10.pendingLanes & ~t;
    e10.pendingLanes = t, e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.expiredLanes &= t, e10.mutableReadLanes &= t, e10.entangledLanes &= t, t = e10.entanglements;
    var n = e10.eventTimes;
    for (e10 = e10.expirationTimes; 0 < r; ) {
      var i = 31 - Mr(r), a = 1 << i;
      t[i] = 0, n[i] = -1, e10[i] = -1, r &= ~a;
    }
  }
  function hh(e10, t) {
    var r = e10.entangledLanes |= t;
    for (e10 = e10.entanglements; r; ) {
      var n = 31 - Mr(r), i = 1 << n;
      i & t | e10[n] & t && (e10[n] |= t), r &= ~i;
    }
  }
  var ke = 0;
  function i1(e10) {
    return e10 &= -e10, 1 < e10 ? 4 < e10 ? (e10 & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var a1, ph, o1, l1, s1, Mf = false, _s = [], Hn = null, Bn = null, Vn = null, Xo = /* @__PURE__ */ new Map(), Qo = /* @__PURE__ */ new Map(), On = [], Uk = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Og(e10, t) {
    switch (e10) {
      case "focusin":
      case "focusout":
        Hn = null;
        break;
      case "dragenter":
      case "dragleave":
        Bn = null;
        break;
      case "mouseover":
      case "mouseout":
        Vn = null;
        break;
      case "pointerover":
      case "pointerout":
        Xo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Qo.delete(t.pointerId);
    }
  }
  function Do(e10, t, r, n, i, a) {
    return e10 === null || e10.nativeEvent !== a ? (e10 = { blockedOn: t, domEventName: r, eventSystemFlags: n, nativeEvent: a, targetContainers: [i] }, t !== null && (t = fl(t), t !== null && ph(t)), e10) : (e10.eventSystemFlags |= n, t = e10.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e10);
  }
  function Hk(e10, t, r, n, i) {
    switch (t) {
      case "focusin":
        return Hn = Do(Hn, e10, t, r, n, i), true;
      case "dragenter":
        return Bn = Do(Bn, e10, t, r, n, i), true;
      case "mouseover":
        return Vn = Do(Vn, e10, t, r, n, i), true;
      case "pointerover":
        var a = i.pointerId;
        return Xo.set(a, Do(Xo.get(a) || null, e10, t, r, n, i)), true;
      case "gotpointercapture":
        return a = i.pointerId, Qo.set(a, Do(Qo.get(a) || null, e10, t, r, n, i)), true;
    }
    return false;
  }
  function u1(e10) {
    var t = Ci(e10.target);
    if (t !== null) {
      var r = zi(t);
      if (r !== null) {
        if (t = r.tag, t === 13) {
          if (t = Qv(r), t !== null) {
            e10.blockedOn = t, s1(e10.priority, function() {
              o1(r);
            });
            return;
          }
        } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          e10.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e10.blockedOn = null;
  }
  function Ys(e10) {
    if (e10.blockedOn !== null) return false;
    for (var t = e10.targetContainers; 0 < t.length; ) {
      var r = Pf(e10.domEventName, e10.eventSystemFlags, t[0], e10.nativeEvent);
      if (r === null) {
        r = e10.nativeEvent;
        var n = new r.constructor(r.type, r);
        Sf = n, r.target.dispatchEvent(n), Sf = null;
      } else return t = fl(r), t !== null && ph(t), e10.blockedOn = r, false;
      t.shift();
    }
    return true;
  }
  function Ig(e10, t, r) {
    Ys(e10) && r.delete(t);
  }
  function Bk() {
    Mf = false, Hn !== null && Ys(Hn) && (Hn = null), Bn !== null && Ys(Bn) && (Bn = null), Vn !== null && Ys(Vn) && (Vn = null), Xo.forEach(Ig), Qo.forEach(Ig);
  }
  function No(e10, t) {
    e10.blockedOn === t && (e10.blockedOn = null, Mf || (Mf = true, er.unstable_scheduleCallback(er.unstable_NormalPriority, Bk)));
  }
  function Zo(e10) {
    function t(i) {
      return No(i, e10);
    }
    if (0 < _s.length) {
      No(_s[0], e10);
      for (var r = 1; r < _s.length; r++) {
        var n = _s[r];
        n.blockedOn === e10 && (n.blockedOn = null);
      }
    }
    for (Hn !== null && No(Hn, e10), Bn !== null && No(Bn, e10), Vn !== null && No(Vn, e10), Xo.forEach(t), Qo.forEach(t), r = 0; r < On.length; r++) n = On[r], n.blockedOn === e10 && (n.blockedOn = null);
    for (; 0 < On.length && (r = On[0], r.blockedOn === null); ) u1(r), r.blockedOn === null && On.shift();
  }
  var Da = mn.ReactCurrentBatchConfig, lu = true;
  function Vk(e10, t, r, n) {
    var i = ke, a = Da.transition;
    Da.transition = null;
    try {
      ke = 1, mh(e10, t, r, n);
    } finally {
      ke = i, Da.transition = a;
    }
  }
  function Wk(e10, t, r, n) {
    var i = ke, a = Da.transition;
    Da.transition = null;
    try {
      ke = 4, mh(e10, t, r, n);
    } finally {
      ke = i, Da.transition = a;
    }
  }
  function mh(e10, t, r, n) {
    if (lu) {
      var i = Pf(e10, t, r, n);
      if (i === null) tf(e10, t, n, su, r), Og(e10, n);
      else if (Hk(i, e10, t, r, n)) n.stopPropagation();
      else if (Og(e10, n), t & 4 && -1 < Uk.indexOf(e10)) {
        for (; i !== null; ) {
          var a = fl(i);
          if (a !== null && a1(a), a = Pf(e10, t, r, n), a === null && tf(e10, t, n, su, r), a === i) break;
          i = a;
        }
        i !== null && n.stopPropagation();
      } else tf(e10, t, n, null, r);
    }
  }
  var su = null;
  function Pf(e10, t, r, n) {
    if (su = null, e10 = dh(n), e10 = Ci(e10), e10 !== null) if (t = zi(e10), t === null) e10 = null;
    else if (r = t.tag, r === 13) {
      if (e10 = Qv(t), e10 !== null) return e10;
      e10 = null;
    } else if (r === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e10 = null;
    } else t !== e10 && (e10 = null);
    return su = e10, null;
  }
  function c1(e10) {
    switch (e10) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (_k()) {
          case fh:
            return 1;
          case t1:
            return 4;
          case au:
          case Ak:
            return 16;
          case r1:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var jn = null, gh = null, qs = null;
  function d1() {
    if (qs) return qs;
    var e10, t = gh, r = t.length, n, i = "value" in jn ? jn.value : jn.textContent, a = i.length;
    for (e10 = 0; e10 < r && t[e10] === i[e10]; e10++) ;
    var o = r - e10;
    for (n = 1; n <= o && t[r - n] === i[a - n]; n++) ;
    return qs = i.slice(e10, 1 < n ? 1 - n : void 0);
  }
  function Gs(e10) {
    var t = e10.keyCode;
    return "charCode" in e10 ? (e10 = e10.charCode, e10 === 0 && t === 13 && (e10 = 13)) : e10 = t, e10 === 10 && (e10 = 13), 32 <= e10 || e10 === 13 ? e10 : 0;
  }
  function As() {
    return true;
  }
  function jg() {
    return false;
  }
  function tr(e10) {
    function t(r, n, i, a, o) {
      this._reactName = r, this._targetInst = i, this.type = n, this.nativeEvent = a, this.target = o, this.currentTarget = null;
      for (var l in e10) e10.hasOwnProperty(l) && (r = e10[l], this[l] = r ? r(a) : a[l]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === false) ? As : jg, this.isPropagationStopped = jg, this;
    }
    return je(t.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var r = this.nativeEvent;
      r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = false), this.isDefaultPrevented = As);
    }, stopPropagation: function() {
      var r = this.nativeEvent;
      r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = true), this.isPropagationStopped = As);
    }, persist: function() {
    }, isPersistent: As }), t;
  }
  var za = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e10) {
    return e10.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, vh = tr(za), dl = je({}, za, { view: 0, detail: 0 }), Yk = tr(dl), Kd, Xd, Lo, Du = je({}, dl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: yh, button: 0, buttons: 0, relatedTarget: function(e10) {
    return e10.relatedTarget === void 0 ? e10.fromElement === e10.srcElement ? e10.toElement : e10.fromElement : e10.relatedTarget;
  }, movementX: function(e10) {
    return "movementX" in e10 ? e10.movementX : (e10 !== Lo && (Lo && e10.type === "mousemove" ? (Kd = e10.screenX - Lo.screenX, Xd = e10.screenY - Lo.screenY) : Xd = Kd = 0, Lo = e10), Kd);
  }, movementY: function(e10) {
    return "movementY" in e10 ? e10.movementY : Xd;
  } }), Ug = tr(Du), qk = je({}, Du, { dataTransfer: 0 }), Gk = tr(qk), Kk = je({}, dl, { relatedTarget: 0 }), Qd = tr(Kk), Xk = je({}, za, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Qk = tr(Xk), Zk = je({}, za, { clipboardData: function(e10) {
    return "clipboardData" in e10 ? e10.clipboardData : window.clipboardData;
  } }), Jk = tr(Zk), e6 = je({}, za, { data: 0 }), Hg = tr(e6), t6 = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, r6 = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, n6 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function i6(e10) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e10) : (e10 = n6[e10]) ? !!t[e10] : false;
  }
  function yh() {
    return i6;
  }
  var a6 = je({}, dl, { key: function(e10) {
    if (e10.key) {
      var t = t6[e10.key] || e10.key;
      if (t !== "Unidentified") return t;
    }
    return e10.type === "keypress" ? (e10 = Gs(e10), e10 === 13 ? "Enter" : String.fromCharCode(e10)) : e10.type === "keydown" || e10.type === "keyup" ? r6[e10.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: yh, charCode: function(e10) {
    return e10.type === "keypress" ? Gs(e10) : 0;
  }, keyCode: function(e10) {
    return e10.type === "keydown" || e10.type === "keyup" ? e10.keyCode : 0;
  }, which: function(e10) {
    return e10.type === "keypress" ? Gs(e10) : e10.type === "keydown" || e10.type === "keyup" ? e10.keyCode : 0;
  } }), o6 = tr(a6), l6 = je({}, Du, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Bg = tr(l6), s6 = je({}, dl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: yh }), u6 = tr(s6), c6 = je({}, za, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), d6 = tr(c6), f6 = je({}, Du, { deltaX: function(e10) {
    return "deltaX" in e10 ? e10.deltaX : "wheelDeltaX" in e10 ? -e10.wheelDeltaX : 0;
  }, deltaY: function(e10) {
    return "deltaY" in e10 ? e10.deltaY : "wheelDeltaY" in e10 ? -e10.wheelDeltaY : "wheelDelta" in e10 ? -e10.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 }), h6 = tr(f6), p6 = [9, 13, 27, 32], wh = dn && "CompositionEvent" in window, jo = null;
  dn && "documentMode" in document && (jo = document.documentMode);
  var m6 = dn && "TextEvent" in window && !jo, f1 = dn && (!wh || jo && 8 < jo && 11 >= jo), Vg = " ", Wg = false;
  function h1(e10, t) {
    switch (e10) {
      case "keyup":
        return p6.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function p1(e10) {
    return e10 = e10.detail, typeof e10 == "object" && "data" in e10 ? e10.data : null;
  }
  var pa = false;
  function g6(e10, t) {
    switch (e10) {
      case "compositionend":
        return p1(t);
      case "keypress":
        return t.which !== 32 ? null : (Wg = true, Vg);
      case "textInput":
        return e10 = t.data, e10 === Vg && Wg ? null : e10;
      default:
        return null;
    }
  }
  function v6(e10, t) {
    if (pa) return e10 === "compositionend" || !wh && h1(e10, t) ? (e10 = d1(), qs = gh = jn = null, pa = false, e10) : null;
    switch (e10) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return f1 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var y6 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function Yg(e10) {
    var t = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t === "input" ? !!y6[e10.type] : t === "textarea";
  }
  function m1(e10, t, r, n) {
    Yv(n), t = uu(t, "onChange"), 0 < t.length && (r = new vh("onChange", "change", null, r, n), e10.push({ event: r, listeners: t }));
  }
  var Uo = null, Jo = null;
  function w6(e10) {
    C1(e10, 0);
  }
  function Nu(e10) {
    var t = va(e10);
    if (Iv(t)) return e10;
  }
  function x6(e10, t) {
    if (e10 === "change") return t;
  }
  var g1 = false;
  dn && (dn ? (Fs = "oninput" in document, Fs || (Zd = document.createElement("div"), Zd.setAttribute("oninput", "return;"), Fs = typeof Zd.oninput == "function"), Ts = Fs) : Ts = false, g1 = Ts && (!document.documentMode || 9 < document.documentMode));
  var Ts, Fs, Zd;
  function qg() {
    Uo && (Uo.detachEvent("onpropertychange", v1), Jo = Uo = null);
  }
  function v1(e10) {
    if (e10.propertyName === "value" && Nu(Jo)) {
      var t = [];
      m1(t, Jo, e10, dh(e10)), Xv(w6, t);
    }
  }
  function b6(e10, t, r) {
    e10 === "focusin" ? (qg(), Uo = t, Jo = r, Uo.attachEvent("onpropertychange", v1)) : e10 === "focusout" && qg();
  }
  function k6(e10) {
    if (e10 === "selectionchange" || e10 === "keyup" || e10 === "keydown") return Nu(Jo);
  }
  function E6(e10, t) {
    if (e10 === "click") return Nu(t);
  }
  function R6(e10, t) {
    if (e10 === "input" || e10 === "change") return Nu(t);
  }
  function S6(e10, t) {
    return e10 === t && (e10 !== 0 || 1 / e10 === 1 / t) || e10 !== e10 && t !== t;
  }
  var _r = typeof Object.is == "function" ? Object.is : S6;
  function el(e10, t) {
    if (_r(e10, t)) return true;
    if (typeof e10 != "object" || e10 === null || typeof t != "object" || t === null) return false;
    var r = Object.keys(e10), n = Object.keys(t);
    if (r.length !== n.length) return false;
    for (n = 0; n < r.length; n++) {
      var i = r[n];
      if (!hf.call(t, i) || !_r(e10[i], t[i])) return false;
    }
    return true;
  }
  function Gg(e10) {
    for (; e10 && e10.firstChild; ) e10 = e10.firstChild;
    return e10;
  }
  function Kg(e10, t) {
    var r = Gg(e10);
    e10 = 0;
    for (var n; r; ) {
      if (r.nodeType === 3) {
        if (n = e10 + r.textContent.length, e10 <= t && n >= t) return { node: r, offset: t - e10 };
        e10 = n;
      }
      e: {
        for (; r; ) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = Gg(r);
    }
  }
  function y1(e10, t) {
    return e10 && t ? e10 === t ? true : e10 && e10.nodeType === 3 ? false : t && t.nodeType === 3 ? y1(e10, t.parentNode) : "contains" in e10 ? e10.contains(t) : e10.compareDocumentPosition ? !!(e10.compareDocumentPosition(t) & 16) : false : false;
  }
  function w1() {
    for (var e10 = window, t = ru(); t instanceof e10.HTMLIFrameElement; ) {
      try {
        var r = typeof t.contentWindow.location.href == "string";
      } catch {
        r = false;
      }
      if (r) e10 = t.contentWindow;
      else break;
      t = ru(e10.document);
    }
    return t;
  }
  function xh(e10) {
    var t = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t && (t === "input" && (e10.type === "text" || e10.type === "search" || e10.type === "tel" || e10.type === "url" || e10.type === "password") || t === "textarea" || e10.contentEditable === "true");
  }
  function C6(e10) {
    var t = w1(), r = e10.focusedElem, n = e10.selectionRange;
    if (t !== r && r && r.ownerDocument && y1(r.ownerDocument.documentElement, r)) {
      if (n !== null && xh(r)) {
        if (t = n.start, e10 = n.end, e10 === void 0 && (e10 = t), "selectionStart" in r) r.selectionStart = t, r.selectionEnd = Math.min(e10, r.value.length);
        else if (e10 = (t = r.ownerDocument || document) && t.defaultView || window, e10.getSelection) {
          e10 = e10.getSelection();
          var i = r.textContent.length, a = Math.min(n.start, i);
          n = n.end === void 0 ? a : Math.min(n.end, i), !e10.extend && a > n && (i = n, n = a, a = i), i = Kg(r, a);
          var o = Kg(r, n);
          i && o && (e10.rangeCount !== 1 || e10.anchorNode !== i.node || e10.anchorOffset !== i.offset || e10.focusNode !== o.node || e10.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e10.removeAllRanges(), a > n ? (e10.addRange(t), e10.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e10.addRange(t)));
        }
      }
      for (t = [], e10 = r; e10 = e10.parentNode; ) e10.nodeType === 1 && t.push({ element: e10, left: e10.scrollLeft, top: e10.scrollTop });
      for (typeof r.focus == "function" && r.focus(), r = 0; r < t.length; r++) e10 = t[r], e10.element.scrollLeft = e10.left, e10.element.scrollTop = e10.top;
    }
  }
  var D6 = dn && "documentMode" in document && 11 >= document.documentMode, ma = null, _f = null, Ho = null, Af = false;
  function Xg(e10, t, r) {
    var n = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    Af || ma == null || ma !== ru(n) || (n = ma, "selectionStart" in n && xh(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = { anchorNode: n.anchorNode, anchorOffset: n.anchorOffset, focusNode: n.focusNode, focusOffset: n.focusOffset }), Ho && el(Ho, n) || (Ho = n, n = uu(_f, "onSelect"), 0 < n.length && (t = new vh("onSelect", "select", null, t, r), e10.push({ event: t, listeners: n }), t.target = ma)));
  }
  function $s(e10, t) {
    var r = {};
    return r[e10.toLowerCase()] = t.toLowerCase(), r["Webkit" + e10] = "webkit" + t, r["Moz" + e10] = "moz" + t, r;
  }
  var ga = { animationend: $s("Animation", "AnimationEnd"), animationiteration: $s("Animation", "AnimationIteration"), animationstart: $s("Animation", "AnimationStart"), transitionend: $s("Transition", "TransitionEnd") }, Jd = {}, x1 = {};
  dn && (x1 = document.createElement("div").style, "AnimationEvent" in window || (delete ga.animationend.animation, delete ga.animationiteration.animation, delete ga.animationstart.animation), "TransitionEvent" in window || delete ga.transitionend.transition);
  function Lu(e10) {
    if (Jd[e10]) return Jd[e10];
    if (!ga[e10]) return e10;
    var t = ga[e10], r;
    for (r in t) if (t.hasOwnProperty(r) && r in x1) return Jd[e10] = t[r];
    return e10;
  }
  var b1 = Lu("animationend"), k1 = Lu("animationiteration"), E1 = Lu("animationstart"), R1 = Lu("transitionend"), S1 = /* @__PURE__ */ new Map(), Qg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zn(e10, t) {
    S1.set(e10, t), $i(t, [e10]);
  }
  for (zs = 0; zs < Qg.length; zs++) Os = Qg[zs], Zg = Os.toLowerCase(), Jg = Os[0].toUpperCase() + Os.slice(1), Zn(Zg, "on" + Jg);
  var Os, Zg, Jg, zs;
  Zn(b1, "onAnimationEnd");
  Zn(k1, "onAnimationIteration");
  Zn(E1, "onAnimationStart");
  Zn("dblclick", "onDoubleClick");
  Zn("focusin", "onFocus");
  Zn("focusout", "onBlur");
  Zn(R1, "onTransitionEnd");
  Ma("onMouseEnter", ["mouseout", "mouseover"]);
  Ma("onMouseLeave", ["mouseout", "mouseover"]);
  Ma("onPointerEnter", ["pointerout", "pointerover"]);
  Ma("onPointerLeave", ["pointerout", "pointerover"]);
  $i("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  $i("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  $i("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  $i("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  $i("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  $i("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var zo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), N6 = new Set("cancel close invalid load scroll toggle".split(" ").concat(zo));
  function ev(e10, t, r) {
    var n = e10.type || "unknown-event";
    e10.currentTarget = r, Nk(n, t, void 0, e10), e10.currentTarget = null;
  }
  function C1(e10, t) {
    t = (t & 4) !== 0;
    for (var r = 0; r < e10.length; r++) {
      var n = e10[r], i = n.event;
      n = n.listeners;
      e: {
        var a = void 0;
        if (t) for (var o = n.length - 1; 0 <= o; o--) {
          var l = n[o], s = l.instance, u = l.currentTarget;
          if (l = l.listener, s !== a && i.isPropagationStopped()) break e;
          ev(i, l, u), a = s;
        }
        else for (o = 0; o < n.length; o++) {
          if (l = n[o], s = l.instance, u = l.currentTarget, l = l.listener, s !== a && i.isPropagationStopped()) break e;
          ev(i, l, u), a = s;
        }
      }
    }
    if (iu) throw e10 = Nf, iu = false, Nf = null, e10;
  }
  function Le(e10, t) {
    var r = t[Of];
    r === void 0 && (r = t[Of] = /* @__PURE__ */ new Set());
    var n = e10 + "__bubble";
    r.has(n) || (D1(t, e10, 2, false), r.add(n));
  }
  function ef(e10, t, r) {
    var n = 0;
    t && (n |= 4), D1(r, e10, n, t);
  }
  var Is = "_reactListening" + Math.random().toString(36).slice(2);
  function tl(e10) {
    if (!e10[Is]) {
      e10[Is] = true, Tv.forEach(function(r) {
        r !== "selectionchange" && (N6.has(r) || ef(r, false, e10), ef(r, true, e10));
      });
      var t = e10.nodeType === 9 ? e10 : e10.ownerDocument;
      t === null || t[Is] || (t[Is] = true, ef("selectionchange", false, t));
    }
  }
  function D1(e10, t, r, n) {
    switch (c1(t)) {
      case 1:
        var i = Vk;
        break;
      case 4:
        i = Wk;
        break;
      default:
        i = mh;
    }
    r = i.bind(null, t, r, e10), i = void 0, !Df || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = true), n ? i !== void 0 ? e10.addEventListener(t, r, { capture: true, passive: i }) : e10.addEventListener(t, r, true) : i !== void 0 ? e10.addEventListener(t, r, { passive: i }) : e10.addEventListener(t, r, false);
  }
  function tf(e10, t, r, n, i) {
    var a = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null) e: for (; ; ) {
      if (n === null) return;
      var o = n.tag;
      if (o === 3 || o === 4) {
        var l = n.stateNode.containerInfo;
        if (l === i || l.nodeType === 8 && l.parentNode === i) break;
        if (o === 4) for (o = n.return; o !== null; ) {
          var s = o.tag;
          if ((s === 3 || s === 4) && (s = o.stateNode.containerInfo, s === i || s.nodeType === 8 && s.parentNode === i)) return;
          o = o.return;
        }
        for (; l !== null; ) {
          if (o = Ci(l), o === null) return;
          if (s = o.tag, s === 5 || s === 6) {
            n = a = o;
            continue e;
          }
          l = l.parentNode;
        }
      }
      n = n.return;
    }
    Xv(function() {
      var u = a, c = dh(r), d = [];
      e: {
        var f = S1.get(e10);
        if (f !== void 0) {
          var p = vh, v = e10;
          switch (e10) {
            case "keypress":
              if (Gs(r) === 0) break e;
            case "keydown":
            case "keyup":
              p = o6;
              break;
            case "focusin":
              v = "focus", p = Qd;
              break;
            case "focusout":
              v = "blur", p = Qd;
              break;
            case "beforeblur":
            case "afterblur":
              p = Qd;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = Ug;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = Gk;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = u6;
              break;
            case b1:
            case k1:
            case E1:
              p = Qk;
              break;
            case R1:
              p = d6;
              break;
            case "scroll":
              p = Yk;
              break;
            case "wheel":
              p = h6;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = Jk;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = Bg;
          }
          var y = (t & 4) !== 0, g = !y && e10 === "scroll", m = y ? f !== null ? f + "Capture" : null : f;
          y = [];
          for (var h = u, w; h !== null; ) {
            w = h;
            var b = w.stateNode;
            if (w.tag === 5 && b !== null && (w = b, m !== null && (b = Ko(h, m), b != null && y.push(rl(h, b, w)))), g) break;
            h = h.return;
          }
          0 < y.length && (f = new p(f, v, null, r, c), d.push({ event: f, listeners: y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (f = e10 === "mouseover" || e10 === "pointerover", p = e10 === "mouseout" || e10 === "pointerout", f && r !== Sf && (v = r.relatedTarget || r.fromElement) && (Ci(v) || v[fn])) break e;
          if ((p || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window, p ? (v = r.relatedTarget || r.toElement, p = u, v = v ? Ci(v) : null, v !== null && (g = zi(v), v !== g || v.tag !== 5 && v.tag !== 6) && (v = null)) : (p = null, v = u), p !== v)) {
            if (y = Ug, b = "onMouseLeave", m = "onMouseEnter", h = "mouse", (e10 === "pointerout" || e10 === "pointerover") && (y = Bg, b = "onPointerLeave", m = "onPointerEnter", h = "pointer"), g = p == null ? f : va(p), w = v == null ? f : va(v), f = new y(b, h + "leave", p, r, c), f.target = g, f.relatedTarget = w, b = null, Ci(c) === u && (y = new y(m, h + "enter", v, r, c), y.target = w, y.relatedTarget = g, b = y), g = b, p && v) t: {
              for (y = p, m = v, h = 0, w = y; w; w = da(w)) h++;
              for (w = 0, b = m; b; b = da(b)) w++;
              for (; 0 < h - w; ) y = da(y), h--;
              for (; 0 < w - h; ) m = da(m), w--;
              for (; h--; ) {
                if (y === m || m !== null && y === m.alternate) break t;
                y = da(y), m = da(m);
              }
              y = null;
            }
            else y = null;
            p !== null && tv(d, f, p, y, false), v !== null && g !== null && tv(d, g, v, y, true);
          }
        }
        e: {
          if (f = u ? va(u) : window, p = f.nodeName && f.nodeName.toLowerCase(), p === "select" || p === "input" && f.type === "file") var k = x6;
          else if (Yg(f)) if (g1) k = R6;
          else {
            k = k6;
            var L = b6;
          }
          else (p = f.nodeName) && p.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (k = E6);
          if (k && (k = k(e10, u))) {
            m1(d, k, r, c);
            break e;
          }
          L && L(e10, f, u), e10 === "focusout" && (L = f._wrapperState) && L.controlled && f.type === "number" && xf(f, "number", f.value);
        }
        switch (L = u ? va(u) : window, e10) {
          case "focusin":
            (Yg(L) || L.contentEditable === "true") && (ma = L, _f = u, Ho = null);
            break;
          case "focusout":
            Ho = _f = ma = null;
            break;
          case "mousedown":
            Af = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Af = false, Xg(d, r, c);
            break;
          case "selectionchange":
            if (D6) break;
          case "keydown":
          case "keyup":
            Xg(d, r, c);
        }
        var D;
        if (wh) e: {
          switch (e10) {
            case "compositionstart":
              var x = "onCompositionStart";
              break e;
            case "compositionend":
              x = "onCompositionEnd";
              break e;
            case "compositionupdate":
              x = "onCompositionUpdate";
              break e;
          }
          x = void 0;
        }
        else pa ? h1(e10, r) && (x = "onCompositionEnd") : e10 === "keydown" && r.keyCode === 229 && (x = "onCompositionStart");
        x && (f1 && r.locale !== "ko" && (pa || x !== "onCompositionStart" ? x === "onCompositionEnd" && pa && (D = d1()) : (jn = c, gh = "value" in jn ? jn.value : jn.textContent, pa = true)), L = uu(u, x), 0 < L.length && (x = new Hg(x, e10, null, r, c), d.push({ event: x, listeners: L }), D ? x.data = D : (D = p1(r), D !== null && (x.data = D)))), (D = m6 ? g6(e10, r) : v6(e10, r)) && (u = uu(u, "onBeforeInput"), 0 < u.length && (c = new Hg("onBeforeInput", "beforeinput", null, r, c), d.push({ event: c, listeners: u }), c.data = D));
      }
      C1(d, t);
    });
  }
  function rl(e10, t, r) {
    return { instance: e10, listener: t, currentTarget: r };
  }
  function uu(e10, t) {
    for (var r = t + "Capture", n = []; e10 !== null; ) {
      var i = e10, a = i.stateNode;
      i.tag === 5 && a !== null && (i = a, a = Ko(e10, r), a != null && n.unshift(rl(e10, a, i)), a = Ko(e10, t), a != null && n.push(rl(e10, a, i))), e10 = e10.return;
    }
    return n;
  }
  function da(e10) {
    if (e10 === null) return null;
    do
      e10 = e10.return;
    while (e10 && e10.tag !== 5);
    return e10 || null;
  }
  function tv(e10, t, r, n, i) {
    for (var a = t._reactName, o = []; r !== null && r !== n; ) {
      var l = r, s = l.alternate, u = l.stateNode;
      if (s !== null && s === n) break;
      l.tag === 5 && u !== null && (l = u, i ? (s = Ko(r, a), s != null && o.unshift(rl(r, s, l))) : i || (s = Ko(r, a), s != null && o.push(rl(r, s, l)))), r = r.return;
    }
    o.length !== 0 && e10.push({ event: t, listeners: o });
  }
  var L6 = /\r\n?/g, M6 = /\u0000|\uFFFD/g;
  function rv(e10) {
    return (typeof e10 == "string" ? e10 : "" + e10).replace(L6, `
`).replace(M6, "");
  }
  function js(e10, t, r) {
    if (t = rv(t), rv(e10) !== t && r) throw Error(O(425));
  }
  function cu() {
  }
  var Tf = null, Ff = null;
  function $f(e10, t) {
    return e10 === "textarea" || e10 === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var zf = typeof setTimeout == "function" ? setTimeout : void 0, P6 = typeof clearTimeout == "function" ? clearTimeout : void 0, nv = typeof Promise == "function" ? Promise : void 0, _6 = typeof queueMicrotask == "function" ? queueMicrotask : typeof nv < "u" ? function(e10) {
    return nv.resolve(null).then(e10).catch(A6);
  } : zf;
  function A6(e10) {
    setTimeout(function() {
      throw e10;
    });
  }
  function rf(e10, t) {
    var r = t, n = 0;
    do {
      var i = r.nextSibling;
      if (e10.removeChild(r), i && i.nodeType === 8) if (r = i.data, r === "/$") {
        if (n === 0) {
          e10.removeChild(i), Zo(t);
          return;
        }
        n--;
      } else r !== "$" && r !== "$?" && r !== "$!" || n++;
      r = i;
    } while (r);
    Zo(t);
  }
  function Wn(e10) {
    for (; e10 != null; e10 = e10.nextSibling) {
      var t = e10.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e10.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e10;
  }
  function iv(e10) {
    e10 = e10.previousSibling;
    for (var t = 0; e10; ) {
      if (e10.nodeType === 8) {
        var r = e10.data;
        if (r === "$" || r === "$!" || r === "$?") {
          if (t === 0) return e10;
          t--;
        } else r === "/$" && t++;
      }
      e10 = e10.previousSibling;
    }
    return null;
  }
  var Oa = Math.random().toString(36).slice(2), Br = "__reactFiber$" + Oa, nl = "__reactProps$" + Oa, fn = "__reactContainer$" + Oa, Of = "__reactEvents$" + Oa, T6 = "__reactListeners$" + Oa, F6 = "__reactHandles$" + Oa;
  function Ci(e10) {
    var t = e10[Br];
    if (t) return t;
    for (var r = e10.parentNode; r; ) {
      if (t = r[fn] || r[Br]) {
        if (r = t.alternate, t.child !== null || r !== null && r.child !== null) for (e10 = iv(e10); e10 !== null; ) {
          if (r = e10[Br]) return r;
          e10 = iv(e10);
        }
        return t;
      }
      e10 = r, r = e10.parentNode;
    }
    return null;
  }
  function fl(e10) {
    return e10 = e10[Br] || e10[fn], !e10 || e10.tag !== 5 && e10.tag !== 6 && e10.tag !== 13 && e10.tag !== 3 ? null : e10;
  }
  function va(e10) {
    if (e10.tag === 5 || e10.tag === 6) return e10.stateNode;
    throw Error(O(33));
  }
  function Mu(e10) {
    return e10[nl] || null;
  }
  var If = [], ya = -1;
  function Jn(e10) {
    return { current: e10 };
  }
  function Me(e10) {
    0 > ya || (e10.current = If[ya], If[ya] = null, ya--);
  }
  function Ne(e10, t) {
    ya++, If[ya] = e10.current, e10.current = t;
  }
  var Qn = {}, Rt = Jn(Qn), Yt = Jn(false), Pi = Qn;
  function Pa(e10, t) {
    var r = e10.type.contextTypes;
    if (!r) return Qn;
    var n = e10.stateNode;
    if (n && n.__reactInternalMemoizedUnmaskedChildContext === t) return n.__reactInternalMemoizedMaskedChildContext;
    var i = {}, a;
    for (a in r) i[a] = t[a];
    return n && (e10 = e10.stateNode, e10.__reactInternalMemoizedUnmaskedChildContext = t, e10.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function qt(e10) {
    return e10 = e10.childContextTypes, e10 != null;
  }
  function du() {
    Me(Yt), Me(Rt);
  }
  function av(e10, t, r) {
    if (Rt.current !== Qn) throw Error(O(168));
    Ne(Rt, t), Ne(Yt, r);
  }
  function N1(e10, t, r) {
    var n = e10.stateNode;
    if (t = t.childContextTypes, typeof n.getChildContext != "function") return r;
    n = n.getChildContext();
    for (var i in n) if (!(i in t)) throw Error(O(108, bk(e10) || "Unknown", i));
    return je({}, r, n);
  }
  function fu(e10) {
    return e10 = (e10 = e10.stateNode) && e10.__reactInternalMemoizedMergedChildContext || Qn, Pi = Rt.current, Ne(Rt, e10), Ne(Yt, Yt.current), true;
  }
  function ov(e10, t, r) {
    var n = e10.stateNode;
    if (!n) throw Error(O(169));
    r ? (e10 = N1(e10, t, Pi), n.__reactInternalMemoizedMergedChildContext = e10, Me(Yt), Me(Rt), Ne(Rt, e10)) : Me(Yt), Ne(Yt, r);
  }
  var ln = null, Pu = false, nf = false;
  function L1(e10) {
    ln === null ? ln = [e10] : ln.push(e10);
  }
  function $6(e10) {
    Pu = true, L1(e10);
  }
  function ei() {
    if (!nf && ln !== null) {
      nf = true;
      var e10 = 0, t = ke;
      try {
        var r = ln;
        for (ke = 1; e10 < r.length; e10++) {
          var n = r[e10];
          do
            n = n(true);
          while (n !== null);
        }
        ln = null, Pu = false;
      } catch (i) {
        throw ln !== null && (ln = ln.slice(e10 + 1)), e1(fh, ei), i;
      } finally {
        ke = t, nf = false;
      }
    }
    return null;
  }
  var wa = [], xa = 0, hu = null, pu = 0, sr = [], ur = 0, _i = null, sn = 1, un = "";
  function Ri(e10, t) {
    wa[xa++] = pu, wa[xa++] = hu, hu = e10, pu = t;
  }
  function M1(e10, t, r) {
    sr[ur++] = sn, sr[ur++] = un, sr[ur++] = _i, _i = e10;
    var n = sn;
    e10 = un;
    var i = 32 - Mr(n) - 1;
    n &= ~(1 << i), r += 1;
    var a = 32 - Mr(t) + i;
    if (30 < a) {
      var o = i - i % 5;
      a = (n & (1 << o) - 1).toString(32), n >>= o, i -= o, sn = 1 << 32 - Mr(t) + i | r << i | n, un = a + e10;
    } else sn = 1 << a | r << i | n, un = e10;
  }
  function bh(e10) {
    e10.return !== null && (Ri(e10, 1), M1(e10, 1, 0));
  }
  function kh(e10) {
    for (; e10 === hu; ) hu = wa[--xa], wa[xa] = null, pu = wa[--xa], wa[xa] = null;
    for (; e10 === _i; ) _i = sr[--ur], sr[ur] = null, un = sr[--ur], sr[ur] = null, sn = sr[--ur], sr[ur] = null;
  }
  var Jt = null, Zt = null, Fe = false, Lr = null;
  function P1(e10, t) {
    var r = cr(5, null, null, 0);
    r.elementType = "DELETED", r.stateNode = t, r.return = e10, t = e10.deletions, t === null ? (e10.deletions = [r], e10.flags |= 16) : t.push(r);
  }
  function lv(e10, t) {
    switch (e10.tag) {
      case 5:
        var r = e10.type;
        return t = t.nodeType !== 1 || r.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e10.stateNode = t, Jt = e10, Zt = Wn(t.firstChild), true) : false;
      case 6:
        return t = e10.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e10.stateNode = t, Jt = e10, Zt = null, true) : false;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (r = _i !== null ? { id: sn, overflow: un } : null, e10.memoizedState = { dehydrated: t, treeContext: r, retryLane: 1073741824 }, r = cr(18, null, null, 0), r.stateNode = t, r.return = e10, e10.child = r, Jt = e10, Zt = null, true) : false;
      default:
        return false;
    }
  }
  function jf(e10) {
    return (e10.mode & 1) !== 0 && (e10.flags & 128) === 0;
  }
  function Uf(e10) {
    if (Fe) {
      var t = Zt;
      if (t) {
        var r = t;
        if (!lv(e10, t)) {
          if (jf(e10)) throw Error(O(418));
          t = Wn(r.nextSibling);
          var n = Jt;
          t && lv(e10, t) ? P1(n, r) : (e10.flags = e10.flags & -4097 | 2, Fe = false, Jt = e10);
        }
      } else {
        if (jf(e10)) throw Error(O(418));
        e10.flags = e10.flags & -4097 | 2, Fe = false, Jt = e10;
      }
    }
  }
  function sv(e10) {
    for (e10 = e10.return; e10 !== null && e10.tag !== 5 && e10.tag !== 3 && e10.tag !== 13; ) e10 = e10.return;
    Jt = e10;
  }
  function Us(e10) {
    if (e10 !== Jt) return false;
    if (!Fe) return sv(e10), Fe = true, false;
    var t;
    if ((t = e10.tag !== 3) && !(t = e10.tag !== 5) && (t = e10.type, t = t !== "head" && t !== "body" && !$f(e10.type, e10.memoizedProps)), t && (t = Zt)) {
      if (jf(e10)) throw _1(), Error(O(418));
      for (; t; ) P1(e10, t), t = Wn(t.nextSibling);
    }
    if (sv(e10), e10.tag === 13) {
      if (e10 = e10.memoizedState, e10 = e10 !== null ? e10.dehydrated : null, !e10) throw Error(O(317));
      e: {
        for (e10 = e10.nextSibling, t = 0; e10; ) {
          if (e10.nodeType === 8) {
            var r = e10.data;
            if (r === "/$") {
              if (t === 0) {
                Zt = Wn(e10.nextSibling);
                break e;
              }
              t--;
            } else r !== "$" && r !== "$!" && r !== "$?" || t++;
          }
          e10 = e10.nextSibling;
        }
        Zt = null;
      }
    } else Zt = Jt ? Wn(e10.stateNode.nextSibling) : null;
    return true;
  }
  function _1() {
    for (var e10 = Zt; e10; ) e10 = Wn(e10.nextSibling);
  }
  function _a() {
    Zt = Jt = null, Fe = false;
  }
  function Eh(e10) {
    Lr === null ? Lr = [e10] : Lr.push(e10);
  }
  var z6 = mn.ReactCurrentBatchConfig;
  function Mo(e10, t, r) {
    if (e10 = r.ref, e10 !== null && typeof e10 != "function" && typeof e10 != "object") {
      if (r._owner) {
        if (r = r._owner, r) {
          if (r.tag !== 1) throw Error(O(309));
          var n = r.stateNode;
        }
        if (!n) throw Error(O(147, e10));
        var i = n, a = "" + e10;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(o) {
          var l = i.refs;
          o === null ? delete l[a] : l[a] = o;
        }, t._stringRef = a, t);
      }
      if (typeof e10 != "string") throw Error(O(284));
      if (!r._owner) throw Error(O(290, e10));
    }
    return e10;
  }
  function Hs(e10, t) {
    throw e10 = Object.prototype.toString.call(t), Error(O(31, e10 === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e10));
  }
  function uv(e10) {
    var t = e10._init;
    return t(e10._payload);
  }
  function A1(e10) {
    function t(m, h) {
      if (e10) {
        var w = m.deletions;
        w === null ? (m.deletions = [h], m.flags |= 16) : w.push(h);
      }
    }
    function r(m, h) {
      if (!e10) return null;
      for (; h !== null; ) t(m, h), h = h.sibling;
      return null;
    }
    function n(m, h) {
      for (m = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? m.set(h.key, h) : m.set(h.index, h), h = h.sibling;
      return m;
    }
    function i(m, h) {
      return m = Kn(m, h), m.index = 0, m.sibling = null, m;
    }
    function a(m, h, w) {
      return m.index = w, e10 ? (w = m.alternate, w !== null ? (w = w.index, w < h ? (m.flags |= 2, h) : w) : (m.flags |= 2, h)) : (m.flags |= 1048576, h);
    }
    function o(m) {
      return e10 && m.alternate === null && (m.flags |= 2), m;
    }
    function l(m, h, w, b) {
      return h === null || h.tag !== 6 ? (h = df(w, m.mode, b), h.return = m, h) : (h = i(h, w), h.return = m, h);
    }
    function s(m, h, w, b) {
      var k = w.type;
      return k === ha ? c(m, h, w.props.children, b, w.key) : h !== null && (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === $n && uv(k) === h.type) ? (b = i(h, w.props), b.ref = Mo(m, h, w), b.return = m, b) : (b = tu(w.type, w.key, w.props, null, m.mode, b), b.ref = Mo(m, h, w), b.return = m, b);
    }
    function u(m, h, w, b) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== w.containerInfo || h.stateNode.implementation !== w.implementation ? (h = ff(w, m.mode, b), h.return = m, h) : (h = i(h, w.children || []), h.return = m, h);
    }
    function c(m, h, w, b, k) {
      return h === null || h.tag !== 7 ? (h = Mi(w, m.mode, b, k), h.return = m, h) : (h = i(h, w), h.return = m, h);
    }
    function d(m, h, w) {
      if (typeof h == "string" && h !== "" || typeof h == "number") return h = df("" + h, m.mode, w), h.return = m, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Ds:
            return w = tu(h.type, h.key, h.props, null, m.mode, w), w.ref = Mo(m, null, h), w.return = m, w;
          case fa:
            return h = ff(h, m.mode, w), h.return = m, h;
          case $n:
            var b = h._init;
            return d(m, b(h._payload), w);
        }
        if (Fo(h) || Co(h)) return h = Mi(h, m.mode, w, null), h.return = m, h;
        Hs(m, h);
      }
      return null;
    }
    function f(m, h, w, b) {
      var k = h !== null ? h.key : null;
      if (typeof w == "string" && w !== "" || typeof w == "number") return k !== null ? null : l(m, h, "" + w, b);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Ds:
            return w.key === k ? s(m, h, w, b) : null;
          case fa:
            return w.key === k ? u(m, h, w, b) : null;
          case $n:
            return k = w._init, f(m, h, k(w._payload), b);
        }
        if (Fo(w) || Co(w)) return k !== null ? null : c(m, h, w, b, null);
        Hs(m, w);
      }
      return null;
    }
    function p(m, h, w, b, k) {
      if (typeof b == "string" && b !== "" || typeof b == "number") return m = m.get(w) || null, l(h, m, "" + b, k);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ds:
            return m = m.get(b.key === null ? w : b.key) || null, s(h, m, b, k);
          case fa:
            return m = m.get(b.key === null ? w : b.key) || null, u(h, m, b, k);
          case $n:
            var L = b._init;
            return p(m, h, w, L(b._payload), k);
        }
        if (Fo(b) || Co(b)) return m = m.get(w) || null, c(h, m, b, k, null);
        Hs(h, b);
      }
      return null;
    }
    function v(m, h, w, b) {
      for (var k = null, L = null, D = h, x = h = 0, S = null; D !== null && x < w.length; x++) {
        D.index > x ? (S = D, D = null) : S = D.sibling;
        var N = f(m, D, w[x], b);
        if (N === null) {
          D === null && (D = S);
          break;
        }
        e10 && D && N.alternate === null && t(m, D), h = a(N, h, x), L === null ? k = N : L.sibling = N, L = N, D = S;
      }
      if (x === w.length) return r(m, D), Fe && Ri(m, x), k;
      if (D === null) {
        for (; x < w.length; x++) D = d(m, w[x], b), D !== null && (h = a(D, h, x), L === null ? k = D : L.sibling = D, L = D);
        return Fe && Ri(m, x), k;
      }
      for (D = n(m, D); x < w.length; x++) S = p(D, m, x, w[x], b), S !== null && (e10 && S.alternate !== null && D.delete(S.key === null ? x : S.key), h = a(S, h, x), L === null ? k = S : L.sibling = S, L = S);
      return e10 && D.forEach(function(A) {
        return t(m, A);
      }), Fe && Ri(m, x), k;
    }
    function y(m, h, w, b) {
      var k = Co(w);
      if (typeof k != "function") throw Error(O(150));
      if (w = k.call(w), w == null) throw Error(O(151));
      for (var L = k = null, D = h, x = h = 0, S = null, N = w.next(); D !== null && !N.done; x++, N = w.next()) {
        D.index > x ? (S = D, D = null) : S = D.sibling;
        var A = f(m, D, N.value, b);
        if (A === null) {
          D === null && (D = S);
          break;
        }
        e10 && D && A.alternate === null && t(m, D), h = a(A, h, x), L === null ? k = A : L.sibling = A, L = A, D = S;
      }
      if (N.done) return r(m, D), Fe && Ri(m, x), k;
      if (D === null) {
        for (; !N.done; x++, N = w.next()) N = d(m, N.value, b), N !== null && (h = a(N, h, x), L === null ? k = N : L.sibling = N, L = N);
        return Fe && Ri(m, x), k;
      }
      for (D = n(m, D); !N.done; x++, N = w.next()) N = p(D, m, x, N.value, b), N !== null && (e10 && N.alternate !== null && D.delete(N.key === null ? x : N.key), h = a(N, h, x), L === null ? k = N : L.sibling = N, L = N);
      return e10 && D.forEach(function(P) {
        return t(m, P);
      }), Fe && Ri(m, x), k;
    }
    function g(m, h, w, b) {
      if (typeof w == "object" && w !== null && w.type === ha && w.key === null && (w = w.props.children), typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Ds:
            e: {
              for (var k = w.key, L = h; L !== null; ) {
                if (L.key === k) {
                  if (k = w.type, k === ha) {
                    if (L.tag === 7) {
                      r(m, L.sibling), h = i(L, w.props.children), h.return = m, m = h;
                      break e;
                    }
                  } else if (L.elementType === k || typeof k == "object" && k !== null && k.$$typeof === $n && uv(k) === L.type) {
                    r(m, L.sibling), h = i(L, w.props), h.ref = Mo(m, L, w), h.return = m, m = h;
                    break e;
                  }
                  r(m, L);
                  break;
                } else t(m, L);
                L = L.sibling;
              }
              w.type === ha ? (h = Mi(w.props.children, m.mode, b, w.key), h.return = m, m = h) : (b = tu(w.type, w.key, w.props, null, m.mode, b), b.ref = Mo(m, h, w), b.return = m, m = b);
            }
            return o(m);
          case fa:
            e: {
              for (L = w.key; h !== null; ) {
                if (h.key === L) if (h.tag === 4 && h.stateNode.containerInfo === w.containerInfo && h.stateNode.implementation === w.implementation) {
                  r(m, h.sibling), h = i(h, w.children || []), h.return = m, m = h;
                  break e;
                } else {
                  r(m, h);
                  break;
                }
                else t(m, h);
                h = h.sibling;
              }
              h = ff(w, m.mode, b), h.return = m, m = h;
            }
            return o(m);
          case $n:
            return L = w._init, g(m, h, L(w._payload), b);
        }
        if (Fo(w)) return v(m, h, w, b);
        if (Co(w)) return y(m, h, w, b);
        Hs(m, w);
      }
      return typeof w == "string" && w !== "" || typeof w == "number" ? (w = "" + w, h !== null && h.tag === 6 ? (r(m, h.sibling), h = i(h, w), h.return = m, m = h) : (r(m, h), h = df(w, m.mode, b), h.return = m, m = h), o(m)) : r(m, h);
    }
    return g;
  }
  var Aa = A1(true), T1 = A1(false), mu = Jn(null), gu = null, ba = null, Rh = null;
  function Sh() {
    Rh = ba = gu = null;
  }
  function Ch(e10) {
    var t = mu.current;
    Me(mu), e10._currentValue = t;
  }
  function Hf(e10, t, r) {
    for (; e10 !== null; ) {
      var n = e10.alternate;
      if ((e10.childLanes & t) !== t ? (e10.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e10 === r) break;
      e10 = e10.return;
    }
  }
  function Na(e10, t) {
    gu = e10, Rh = ba = null, e10 = e10.dependencies, e10 !== null && e10.firstContext !== null && ((e10.lanes & t) !== 0 && (Wt = true), e10.firstContext = null);
  }
  function fr(e10) {
    var t = e10._currentValue;
    if (Rh !== e10) if (e10 = { context: e10, memoizedValue: t, next: null }, ba === null) {
      if (gu === null) throw Error(O(308));
      ba = e10, gu.dependencies = { lanes: 0, firstContext: e10 };
    } else ba = ba.next = e10;
    return t;
  }
  var Di = null;
  function Dh(e10) {
    Di === null ? Di = [e10] : Di.push(e10);
  }
  function F1(e10, t, r, n) {
    var i = t.interleaved;
    return i === null ? (r.next = r, Dh(t)) : (r.next = i.next, i.next = r), t.interleaved = r, hn(e10, n);
  }
  function hn(e10, t) {
    e10.lanes |= t;
    var r = e10.alternate;
    for (r !== null && (r.lanes |= t), r = e10, e10 = e10.return; e10 !== null; ) e10.childLanes |= t, r = e10.alternate, r !== null && (r.childLanes |= t), r = e10, e10 = e10.return;
    return r.tag === 3 ? r.stateNode : null;
  }
  var zn = false;
  function Nh(e10) {
    e10.updateQueue = { baseState: e10.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $1(e10, t) {
    e10 = e10.updateQueue, t.updateQueue === e10 && (t.updateQueue = { baseState: e10.baseState, firstBaseUpdate: e10.firstBaseUpdate, lastBaseUpdate: e10.lastBaseUpdate, shared: e10.shared, effects: e10.effects });
  }
  function cn(e10, t) {
    return { eventTime: e10, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Yn(e10, t, r) {
    var n = e10.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (ve & 2) !== 0) {
      var i = n.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), n.pending = t, hn(e10, r);
    }
    return i = n.interleaved, i === null ? (t.next = t, Dh(n)) : (t.next = i.next, i.next = t), n.interleaved = t, hn(e10, r);
  }
  function Ks(e10, t, r) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (r & 4194240) !== 0)) {
      var n = t.lanes;
      n &= e10.pendingLanes, r |= n, t.lanes = r, hh(e10, r);
    }
  }
  function cv(e10, t) {
    var r = e10.updateQueue, n = e10.alternate;
    if (n !== null && (n = n.updateQueue, r === n)) {
      var i = null, a = null;
      if (r = r.firstBaseUpdate, r !== null) {
        do {
          var o = { eventTime: r.eventTime, lane: r.lane, tag: r.tag, payload: r.payload, callback: r.callback, next: null };
          a === null ? i = a = o : a = a.next = o, r = r.next;
        } while (r !== null);
        a === null ? i = a = t : a = a.next = t;
      } else i = a = t;
      r = { baseState: n.baseState, firstBaseUpdate: i, lastBaseUpdate: a, shared: n.shared, effects: n.effects }, e10.updateQueue = r;
      return;
    }
    e10 = r.lastBaseUpdate, e10 === null ? r.firstBaseUpdate = t : e10.next = t, r.lastBaseUpdate = t;
  }
  function vu(e10, t, r, n) {
    var i = e10.updateQueue;
    zn = false;
    var a = i.firstBaseUpdate, o = i.lastBaseUpdate, l = i.shared.pending;
    if (l !== null) {
      i.shared.pending = null;
      var s = l, u = s.next;
      s.next = null, o === null ? a = u : o.next = u, o = s;
      var c = e10.alternate;
      c !== null && (c = c.updateQueue, l = c.lastBaseUpdate, l !== o && (l === null ? c.firstBaseUpdate = u : l.next = u, c.lastBaseUpdate = s));
    }
    if (a !== null) {
      var d = i.baseState;
      o = 0, c = u = s = null, l = a;
      do {
        var f = l.lane, p = l.eventTime;
        if ((n & f) === f) {
          c !== null && (c = c.next = { eventTime: p, lane: 0, tag: l.tag, payload: l.payload, callback: l.callback, next: null });
          e: {
            var v = e10, y = l;
            switch (f = t, p = r, y.tag) {
              case 1:
                if (v = y.payload, typeof v == "function") {
                  d = v.call(p, d, f);
                  break e;
                }
                d = v;
                break e;
              case 3:
                v.flags = v.flags & -65537 | 128;
              case 0:
                if (v = y.payload, f = typeof v == "function" ? v.call(p, d, f) : v, f == null) break e;
                d = je({}, d, f);
                break e;
              case 2:
                zn = true;
            }
          }
          l.callback !== null && l.lane !== 0 && (e10.flags |= 64, f = i.effects, f === null ? i.effects = [l] : f.push(l));
        } else p = { eventTime: p, lane: f, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, c === null ? (u = c = p, s = d) : c = c.next = p, o |= f;
        if (l = l.next, l === null) {
          if (l = i.shared.pending, l === null) break;
          f = l, l = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null;
        }
      } while (true);
      if (c === null && (s = d), i.baseState = s, i.firstBaseUpdate = u, i.lastBaseUpdate = c, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          o |= i.lane, i = i.next;
        while (i !== t);
      } else a === null && (i.shared.lanes = 0);
      Ti |= o, e10.lanes = o, e10.memoizedState = d;
    }
  }
  function dv(e10, t, r) {
    if (e10 = t.effects, t.effects = null, e10 !== null) for (t = 0; t < e10.length; t++) {
      var n = e10[t], i = n.callback;
      if (i !== null) {
        if (n.callback = null, n = r, typeof i != "function") throw Error(O(191, i));
        i.call(n);
      }
    }
  }
  var hl = {}, Wr = Jn(hl), il = Jn(hl), al = Jn(hl);
  function Ni(e10) {
    if (e10 === hl) throw Error(O(174));
    return e10;
  }
  function Lh(e10, t) {
    switch (Ne(al, t), Ne(il, e10), Ne(Wr, hl), e10 = t.nodeType, e10) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : kf(null, "");
        break;
      default:
        e10 = e10 === 8 ? t.parentNode : t, t = e10.namespaceURI || null, e10 = e10.tagName, t = kf(t, e10);
    }
    Me(Wr), Ne(Wr, t);
  }
  function Ta() {
    Me(Wr), Me(il), Me(al);
  }
  function z1(e10) {
    Ni(al.current);
    var t = Ni(Wr.current), r = kf(t, e10.type);
    t !== r && (Ne(il, e10), Ne(Wr, r));
  }
  function Mh(e10) {
    il.current === e10 && (Me(Wr), Me(il));
  }
  var Oe = Jn(0);
  function yu(e10) {
    for (var t = e10; t !== null; ) {
      if (t.tag === 13) {
        var r = t.memoizedState;
        if (r !== null && (r = r.dehydrated, r === null || r.data === "$?" || r.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e10) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e10) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var af = [];
  function Ph() {
    for (var e10 = 0; e10 < af.length; e10++) af[e10]._workInProgressVersionPrimary = null;
    af.length = 0;
  }
  var Xs = mn.ReactCurrentDispatcher, of = mn.ReactCurrentBatchConfig, Ai = 0, Ie = null, tt = null, nt = null, wu = false, Bo = false, ol = 0, O6 = 0;
  function bt() {
    throw Error(O(321));
  }
  function _h(e10, t) {
    if (t === null) return false;
    for (var r = 0; r < t.length && r < e10.length; r++) if (!_r(e10[r], t[r])) return false;
    return true;
  }
  function Ah(e10, t, r, n, i, a) {
    if (Ai = a, Ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Xs.current = e10 === null || e10.memoizedState === null ? H6 : B6, e10 = r(n, i), Bo) {
      a = 0;
      do {
        if (Bo = false, ol = 0, 25 <= a) throw Error(O(301));
        a += 1, nt = tt = null, t.updateQueue = null, Xs.current = V6, e10 = r(n, i);
      } while (Bo);
    }
    if (Xs.current = xu, t = tt !== null && tt.next !== null, Ai = 0, nt = tt = Ie = null, wu = false, t) throw Error(O(300));
    return e10;
  }
  function Th() {
    var e10 = ol !== 0;
    return ol = 0, e10;
  }
  function Hr() {
    var e10 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return nt === null ? Ie.memoizedState = nt = e10 : nt = nt.next = e10, nt;
  }
  function hr() {
    if (tt === null) {
      var e10 = Ie.alternate;
      e10 = e10 !== null ? e10.memoizedState : null;
    } else e10 = tt.next;
    var t = nt === null ? Ie.memoizedState : nt.next;
    if (t !== null) nt = t, tt = e10;
    else {
      if (e10 === null) throw Error(O(310));
      tt = e10, e10 = { memoizedState: tt.memoizedState, baseState: tt.baseState, baseQueue: tt.baseQueue, queue: tt.queue, next: null }, nt === null ? Ie.memoizedState = nt = e10 : nt = nt.next = e10;
    }
    return nt;
  }
  function ll(e10, t) {
    return typeof t == "function" ? t(e10) : t;
  }
  function lf(e10) {
    var t = hr(), r = t.queue;
    if (r === null) throw Error(O(311));
    r.lastRenderedReducer = e10;
    var n = tt, i = n.baseQueue, a = r.pending;
    if (a !== null) {
      if (i !== null) {
        var o = i.next;
        i.next = a.next, a.next = o;
      }
      n.baseQueue = i = a, r.pending = null;
    }
    if (i !== null) {
      a = i.next, n = n.baseState;
      var l = o = null, s = null, u = a;
      do {
        var c = u.lane;
        if ((Ai & c) === c) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), n = u.hasEagerState ? u.eagerState : e10(n, u.action);
        else {
          var d = { lane: c, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null };
          s === null ? (l = s = d, o = n) : s = s.next = d, Ie.lanes |= c, Ti |= c;
        }
        u = u.next;
      } while (u !== null && u !== a);
      s === null ? o = n : s.next = l, _r(n, t.memoizedState) || (Wt = true), t.memoizedState = n, t.baseState = o, t.baseQueue = s, r.lastRenderedState = n;
    }
    if (e10 = r.interleaved, e10 !== null) {
      i = e10;
      do
        a = i.lane, Ie.lanes |= a, Ti |= a, i = i.next;
      while (i !== e10);
    } else i === null && (r.lanes = 0);
    return [t.memoizedState, r.dispatch];
  }
  function sf(e10) {
    var t = hr(), r = t.queue;
    if (r === null) throw Error(O(311));
    r.lastRenderedReducer = e10;
    var n = r.dispatch, i = r.pending, a = t.memoizedState;
    if (i !== null) {
      r.pending = null;
      var o = i = i.next;
      do
        a = e10(a, o.action), o = o.next;
      while (o !== i);
      _r(a, t.memoizedState) || (Wt = true), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), r.lastRenderedState = a;
    }
    return [a, n];
  }
  function O1() {
  }
  function I1(e10, t) {
    var r = Ie, n = hr(), i = t(), a = !_r(n.memoizedState, i);
    if (a && (n.memoizedState = i, Wt = true), n = n.queue, Fh(H1.bind(null, r, n, e10), [e10]), n.getSnapshot !== t || a || nt !== null && nt.memoizedState.tag & 1) {
      if (r.flags |= 2048, sl(9, U1.bind(null, r, n, i, t), void 0, null), it === null) throw Error(O(349));
      (Ai & 30) !== 0 || j1(r, t, i);
    }
    return i;
  }
  function j1(e10, t, r) {
    e10.flags |= 16384, e10 = { getSnapshot: t, value: r }, t = Ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ie.updateQueue = t, t.stores = [e10]) : (r = t.stores, r === null ? t.stores = [e10] : r.push(e10));
  }
  function U1(e10, t, r, n) {
    t.value = r, t.getSnapshot = n, B1(t) && V1(e10);
  }
  function H1(e10, t, r) {
    return r(function() {
      B1(t) && V1(e10);
    });
  }
  function B1(e10) {
    var t = e10.getSnapshot;
    e10 = e10.value;
    try {
      var r = t();
      return !_r(e10, r);
    } catch {
      return true;
    }
  }
  function V1(e10) {
    var t = hn(e10, 1);
    t !== null && Pr(t, e10, 1, -1);
  }
  function fv(e10) {
    var t = Hr();
    return typeof e10 == "function" && (e10 = e10()), t.memoizedState = t.baseState = e10, e10 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ll, lastRenderedState: e10 }, t.queue = e10, e10 = e10.dispatch = U6.bind(null, Ie, e10), [t.memoizedState, e10];
  }
  function sl(e10, t, r, n) {
    return e10 = { tag: e10, create: t, destroy: r, deps: n, next: null }, t = Ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ie.updateQueue = t, t.lastEffect = e10.next = e10) : (r = t.lastEffect, r === null ? t.lastEffect = e10.next = e10 : (n = r.next, r.next = e10, e10.next = n, t.lastEffect = e10)), e10;
  }
  function W1() {
    return hr().memoizedState;
  }
  function Qs(e10, t, r, n) {
    var i = Hr();
    Ie.flags |= e10, i.memoizedState = sl(1 | t, r, void 0, n === void 0 ? null : n);
  }
  function _u(e10, t, r, n) {
    var i = hr();
    n = n === void 0 ? null : n;
    var a = void 0;
    if (tt !== null) {
      var o = tt.memoizedState;
      if (a = o.destroy, n !== null && _h(n, o.deps)) {
        i.memoizedState = sl(t, r, a, n);
        return;
      }
    }
    Ie.flags |= e10, i.memoizedState = sl(1 | t, r, a, n);
  }
  function hv(e10, t) {
    return Qs(8390656, 8, e10, t);
  }
  function Fh(e10, t) {
    return _u(2048, 8, e10, t);
  }
  function Y1(e10, t) {
    return _u(4, 2, e10, t);
  }
  function q1(e10, t) {
    return _u(4, 4, e10, t);
  }
  function G1(e10, t) {
    if (typeof t == "function") return e10 = e10(), t(e10), function() {
      t(null);
    };
    if (t != null) return e10 = e10(), t.current = e10, function() {
      t.current = null;
    };
  }
  function K1(e10, t, r) {
    return r = r != null ? r.concat([e10]) : null, _u(4, 4, G1.bind(null, t, e10), r);
  }
  function $h() {
  }
  function X1(e10, t) {
    var r = hr();
    t = t === void 0 ? null : t;
    var n = r.memoizedState;
    return n !== null && t !== null && _h(t, n[1]) ? n[0] : (r.memoizedState = [e10, t], e10);
  }
  function Q1(e10, t) {
    var r = hr();
    t = t === void 0 ? null : t;
    var n = r.memoizedState;
    return n !== null && t !== null && _h(t, n[1]) ? n[0] : (e10 = e10(), r.memoizedState = [e10, t], e10);
  }
  function Z1(e10, t, r) {
    return (Ai & 21) === 0 ? (e10.baseState && (e10.baseState = false, Wt = true), e10.memoizedState = r) : (_r(r, t) || (r = n1(), Ie.lanes |= r, Ti |= r, e10.baseState = true), t);
  }
  function I6(e10, t) {
    var r = ke;
    ke = r !== 0 && 4 > r ? r : 4, e10(true);
    var n = of.transition;
    of.transition = {};
    try {
      e10(false), t();
    } finally {
      ke = r, of.transition = n;
    }
  }
  function J1() {
    return hr().memoizedState;
  }
  function j6(e10, t, r) {
    var n = Gn(e10);
    if (r = { lane: n, action: r, hasEagerState: false, eagerState: null, next: null }, ey(e10)) ty(t, r);
    else if (r = F1(e10, t, r, n), r !== null) {
      var i = $t();
      Pr(r, e10, n, i), ry(r, t, n);
    }
  }
  function U6(e10, t, r) {
    var n = Gn(e10), i = { lane: n, action: r, hasEagerState: false, eagerState: null, next: null };
    if (ey(e10)) ty(t, i);
    else {
      var a = e10.alternate;
      if (e10.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
        var o = t.lastRenderedState, l = a(o, r);
        if (i.hasEagerState = true, i.eagerState = l, _r(l, o)) {
          var s = t.interleaved;
          s === null ? (i.next = i, Dh(t)) : (i.next = s.next, s.next = i), t.interleaved = i;
          return;
        }
      } catch {
      }
      r = F1(e10, t, i, n), r !== null && (i = $t(), Pr(r, e10, n, i), ry(r, t, n));
    }
  }
  function ey(e10) {
    var t = e10.alternate;
    return e10 === Ie || t !== null && t === Ie;
  }
  function ty(e10, t) {
    Bo = wu = true;
    var r = e10.pending;
    r === null ? t.next = t : (t.next = r.next, r.next = t), e10.pending = t;
  }
  function ry(e10, t, r) {
    if ((r & 4194240) !== 0) {
      var n = t.lanes;
      n &= e10.pendingLanes, r |= n, t.lanes = r, hh(e10, r);
    }
  }
  var xu = { readContext: fr, useCallback: bt, useContext: bt, useEffect: bt, useImperativeHandle: bt, useInsertionEffect: bt, useLayoutEffect: bt, useMemo: bt, useReducer: bt, useRef: bt, useState: bt, useDebugValue: bt, useDeferredValue: bt, useTransition: bt, useMutableSource: bt, useSyncExternalStore: bt, useId: bt, unstable_isNewReconciler: false }, H6 = { readContext: fr, useCallback: function(e10, t) {
    return Hr().memoizedState = [e10, t === void 0 ? null : t], e10;
  }, useContext: fr, useEffect: hv, useImperativeHandle: function(e10, t, r) {
    return r = r != null ? r.concat([e10]) : null, Qs(4194308, 4, G1.bind(null, t, e10), r);
  }, useLayoutEffect: function(e10, t) {
    return Qs(4194308, 4, e10, t);
  }, useInsertionEffect: function(e10, t) {
    return Qs(4, 2, e10, t);
  }, useMemo: function(e10, t) {
    var r = Hr();
    return t = t === void 0 ? null : t, e10 = e10(), r.memoizedState = [e10, t], e10;
  }, useReducer: function(e10, t, r) {
    var n = Hr();
    return t = r !== void 0 ? r(t) : t, n.memoizedState = n.baseState = t, e10 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e10, lastRenderedState: t }, n.queue = e10, e10 = e10.dispatch = j6.bind(null, Ie, e10), [n.memoizedState, e10];
  }, useRef: function(e10) {
    var t = Hr();
    return e10 = { current: e10 }, t.memoizedState = e10;
  }, useState: fv, useDebugValue: $h, useDeferredValue: function(e10) {
    return Hr().memoizedState = e10;
  }, useTransition: function() {
    var e10 = fv(false), t = e10[0];
    return e10 = I6.bind(null, e10[1]), Hr().memoizedState = e10, [t, e10];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e10, t, r) {
    var n = Ie, i = Hr();
    if (Fe) {
      if (r === void 0) throw Error(O(407));
      r = r();
    } else {
      if (r = t(), it === null) throw Error(O(349));
      (Ai & 30) !== 0 || j1(n, t, r);
    }
    i.memoizedState = r;
    var a = { value: r, getSnapshot: t };
    return i.queue = a, hv(H1.bind(null, n, a, e10), [e10]), n.flags |= 2048, sl(9, U1.bind(null, n, a, r, t), void 0, null), r;
  }, useId: function() {
    var e10 = Hr(), t = it.identifierPrefix;
    if (Fe) {
      var r = un, n = sn;
      r = (n & ~(1 << 32 - Mr(n) - 1)).toString(32) + r, t = ":" + t + "R" + r, r = ol++, 0 < r && (t += "H" + r.toString(32)), t += ":";
    } else r = O6++, t = ":" + t + "r" + r.toString(32) + ":";
    return e10.memoizedState = t;
  }, unstable_isNewReconciler: false }, B6 = { readContext: fr, useCallback: X1, useContext: fr, useEffect: Fh, useImperativeHandle: K1, useInsertionEffect: Y1, useLayoutEffect: q1, useMemo: Q1, useReducer: lf, useRef: W1, useState: function() {
    return lf(ll);
  }, useDebugValue: $h, useDeferredValue: function(e10) {
    var t = hr();
    return Z1(t, tt.memoizedState, e10);
  }, useTransition: function() {
    var e10 = lf(ll)[0], t = hr().memoizedState;
    return [e10, t];
  }, useMutableSource: O1, useSyncExternalStore: I1, useId: J1, unstable_isNewReconciler: false }, V6 = { readContext: fr, useCallback: X1, useContext: fr, useEffect: Fh, useImperativeHandle: K1, useInsertionEffect: Y1, useLayoutEffect: q1, useMemo: Q1, useReducer: sf, useRef: W1, useState: function() {
    return sf(ll);
  }, useDebugValue: $h, useDeferredValue: function(e10) {
    var t = hr();
    return tt === null ? t.memoizedState = e10 : Z1(t, tt.memoizedState, e10);
  }, useTransition: function() {
    var e10 = sf(ll)[0], t = hr().memoizedState;
    return [e10, t];
  }, useMutableSource: O1, useSyncExternalStore: I1, useId: J1, unstable_isNewReconciler: false };
  function Dr(e10, t) {
    if (e10 && e10.defaultProps) {
      t = je({}, t), e10 = e10.defaultProps;
      for (var r in e10) t[r] === void 0 && (t[r] = e10[r]);
      return t;
    }
    return t;
  }
  function Bf(e10, t, r, n) {
    t = e10.memoizedState, r = r(n, t), r = r == null ? t : je({}, t, r), e10.memoizedState = r, e10.lanes === 0 && (e10.updateQueue.baseState = r);
  }
  var Au = { isMounted: function(e10) {
    return (e10 = e10._reactInternals) ? zi(e10) === e10 : false;
  }, enqueueSetState: function(e10, t, r) {
    e10 = e10._reactInternals;
    var n = $t(), i = Gn(e10), a = cn(n, i);
    a.payload = t, r != null && (a.callback = r), t = Yn(e10, a, i), t !== null && (Pr(t, e10, i, n), Ks(t, e10, i));
  }, enqueueReplaceState: function(e10, t, r) {
    e10 = e10._reactInternals;
    var n = $t(), i = Gn(e10), a = cn(n, i);
    a.tag = 1, a.payload = t, r != null && (a.callback = r), t = Yn(e10, a, i), t !== null && (Pr(t, e10, i, n), Ks(t, e10, i));
  }, enqueueForceUpdate: function(e10, t) {
    e10 = e10._reactInternals;
    var r = $t(), n = Gn(e10), i = cn(r, n);
    i.tag = 2, t != null && (i.callback = t), t = Yn(e10, i, n), t !== null && (Pr(t, e10, n, r), Ks(t, e10, n));
  } };
  function pv(e10, t, r, n, i, a, o) {
    return e10 = e10.stateNode, typeof e10.shouldComponentUpdate == "function" ? e10.shouldComponentUpdate(n, a, o) : t.prototype && t.prototype.isPureReactComponent ? !el(r, n) || !el(i, a) : true;
  }
  function ny(e10, t, r) {
    var n = false, i = Qn, a = t.contextType;
    return typeof a == "object" && a !== null ? a = fr(a) : (i = qt(t) ? Pi : Rt.current, n = t.contextTypes, a = (n = n != null) ? Pa(e10, i) : Qn), t = new t(r, a), e10.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Au, e10.stateNode = t, t._reactInternals = e10, n && (e10 = e10.stateNode, e10.__reactInternalMemoizedUnmaskedChildContext = i, e10.__reactInternalMemoizedMaskedChildContext = a), t;
  }
  function mv(e10, t, r, n) {
    e10 = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(r, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(r, n), t.state !== e10 && Au.enqueueReplaceState(t, t.state, null);
  }
  function Vf(e10, t, r, n) {
    var i = e10.stateNode;
    i.props = r, i.state = e10.memoizedState, i.refs = {}, Nh(e10);
    var a = t.contextType;
    typeof a == "object" && a !== null ? i.context = fr(a) : (a = qt(t) ? Pi : Rt.current, i.context = Pa(e10, a)), i.state = e10.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (Bf(e10, t, a, r), i.state = e10.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Au.enqueueReplaceState(i, i.state, null), vu(e10, r, i, n), i.state = e10.memoizedState), typeof i.componentDidMount == "function" && (e10.flags |= 4194308);
  }
  function Fa(e10, t) {
    try {
      var r = "", n = t;
      do
        r += xk(n), n = n.return;
      while (n);
      var i = r;
    } catch (a) {
      i = `
Error generating stack: ` + a.message + `
` + a.stack;
    }
    return { value: e10, source: t, stack: i, digest: null };
  }
  function uf(e10, t, r) {
    return { value: e10, source: null, stack: r ?? null, digest: t ?? null };
  }
  function Wf(e10, t) {
    try {
      console.error(t.value);
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  var W6 = typeof WeakMap == "function" ? WeakMap : Map;
  function iy(e10, t, r) {
    r = cn(-1, r), r.tag = 3, r.payload = { element: null };
    var n = t.value;
    return r.callback = function() {
      ku || (ku = true, th = n), Wf(e10, t);
    }, r;
  }
  function ay(e10, t, r) {
    r = cn(-1, r), r.tag = 3;
    var n = e10.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = t.value;
      r.payload = function() {
        return n(i);
      }, r.callback = function() {
        Wf(e10, t);
      };
    }
    var a = e10.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (r.callback = function() {
      Wf(e10, t), typeof n != "function" && (qn === null ? qn = /* @__PURE__ */ new Set([this]) : qn.add(this));
      var o = t.stack;
      this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
    }), r;
  }
  function gv(e10, t, r) {
    var n = e10.pingCache;
    if (n === null) {
      n = e10.pingCache = new W6();
      var i = /* @__PURE__ */ new Set();
      n.set(t, i);
    } else i = n.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), n.set(t, i));
    i.has(r) || (i.add(r), e10 = aE.bind(null, e10, t, r), t.then(e10, e10));
  }
  function vv(e10) {
    do {
      var t;
      if ((t = e10.tag === 13) && (t = e10.memoizedState, t = t !== null ? t.dehydrated !== null : true), t) return e10;
      e10 = e10.return;
    } while (e10 !== null);
    return null;
  }
  function yv(e10, t, r, n, i) {
    return (e10.mode & 1) === 0 ? (e10 === t ? e10.flags |= 65536 : (e10.flags |= 128, r.flags |= 131072, r.flags &= -52805, r.tag === 1 && (r.alternate === null ? r.tag = 17 : (t = cn(-1, 1), t.tag = 2, Yn(r, t, 1))), r.lanes |= 1), e10) : (e10.flags |= 65536, e10.lanes = i, e10);
  }
  var Y6 = mn.ReactCurrentOwner, Wt = false;
  function Ft(e10, t, r, n) {
    t.child = e10 === null ? T1(t, null, r, n) : Aa(t, e10.child, r, n);
  }
  function wv(e10, t, r, n, i) {
    r = r.render;
    var a = t.ref;
    return Na(t, i), n = Ah(e10, t, r, n, a, i), r = Th(), e10 !== null && !Wt ? (t.updateQueue = e10.updateQueue, t.flags &= -2053, e10.lanes &= ~i, pn(e10, t, i)) : (Fe && r && bh(t), t.flags |= 1, Ft(e10, t, n, i), t.child);
  }
  function xv(e10, t, r, n, i) {
    if (e10 === null) {
      var a = r.type;
      return typeof a == "function" && !Vh(a) && a.defaultProps === void 0 && r.compare === null && r.defaultProps === void 0 ? (t.tag = 15, t.type = a, oy(e10, t, a, n, i)) : (e10 = tu(r.type, null, n, t, t.mode, i), e10.ref = t.ref, e10.return = t, t.child = e10);
    }
    if (a = e10.child, (e10.lanes & i) === 0) {
      var o = a.memoizedProps;
      if (r = r.compare, r = r !== null ? r : el, r(o, n) && e10.ref === t.ref) return pn(e10, t, i);
    }
    return t.flags |= 1, e10 = Kn(a, n), e10.ref = t.ref, e10.return = t, t.child = e10;
  }
  function oy(e10, t, r, n, i) {
    if (e10 !== null) {
      var a = e10.memoizedProps;
      if (el(a, n) && e10.ref === t.ref) if (Wt = false, t.pendingProps = n = a, (e10.lanes & i) !== 0) (e10.flags & 131072) !== 0 && (Wt = true);
      else return t.lanes = e10.lanes, pn(e10, t, i);
    }
    return Yf(e10, t, r, n, i);
  }
  function ly(e10, t, r) {
    var n = t.pendingProps, i = n.children, a = e10 !== null ? e10.memoizedState : null;
    if (n.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ne(Ea, Qt), Qt |= r;
    else {
      if ((r & 1073741824) === 0) return e10 = a !== null ? a.baseLanes | r : r, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e10, cachePool: null, transitions: null }, t.updateQueue = null, Ne(Ea, Qt), Qt |= e10, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, n = a !== null ? a.baseLanes : r, Ne(Ea, Qt), Qt |= n;
    }
    else a !== null ? (n = a.baseLanes | r, t.memoizedState = null) : n = r, Ne(Ea, Qt), Qt |= n;
    return Ft(e10, t, i, r), t.child;
  }
  function sy(e10, t) {
    var r = t.ref;
    (e10 === null && r !== null || e10 !== null && e10.ref !== r) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Yf(e10, t, r, n, i) {
    var a = qt(r) ? Pi : Rt.current;
    return a = Pa(t, a), Na(t, i), r = Ah(e10, t, r, n, a, i), n = Th(), e10 !== null && !Wt ? (t.updateQueue = e10.updateQueue, t.flags &= -2053, e10.lanes &= ~i, pn(e10, t, i)) : (Fe && n && bh(t), t.flags |= 1, Ft(e10, t, r, i), t.child);
  }
  function bv(e10, t, r, n, i) {
    if (qt(r)) {
      var a = true;
      fu(t);
    } else a = false;
    if (Na(t, i), t.stateNode === null) Zs(e10, t), ny(t, r, n), Vf(t, r, n, i), n = true;
    else if (e10 === null) {
      var o = t.stateNode, l = t.memoizedProps;
      o.props = l;
      var s = o.context, u = r.contextType;
      typeof u == "object" && u !== null ? u = fr(u) : (u = qt(r) ? Pi : Rt.current, u = Pa(t, u));
      var c = r.getDerivedStateFromProps, d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== n || s !== u) && mv(t, o, n, u), zn = false;
      var f = t.memoizedState;
      o.state = f, vu(t, n, o, i), s = t.memoizedState, l !== n || f !== s || Yt.current || zn ? (typeof c == "function" && (Bf(t, r, c, n), s = t.memoizedState), (l = zn || pv(t, r, l, n, f, s, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = s), o.props = n, o.state = s, o.context = u, n = l) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), n = false);
    } else {
      o = t.stateNode, $1(e10, t), l = t.memoizedProps, u = t.type === t.elementType ? l : Dr(t.type, l), o.props = u, d = t.pendingProps, f = o.context, s = r.contextType, typeof s == "object" && s !== null ? s = fr(s) : (s = qt(r) ? Pi : Rt.current, s = Pa(t, s));
      var p = r.getDerivedStateFromProps;
      (c = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== d || f !== s) && mv(t, o, n, s), zn = false, f = t.memoizedState, o.state = f, vu(t, n, o, i);
      var v = t.memoizedState;
      l !== d || f !== v || Yt.current || zn ? (typeof p == "function" && (Bf(t, r, p, n), v = t.memoizedState), (u = zn || pv(t, r, u, n, f, v, s) || false) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(n, v, s), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(n, v, s)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || l === e10.memoizedProps && f === e10.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e10.memoizedProps && f === e10.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = v), o.props = n, o.state = v, o.context = s, n = u) : (typeof o.componentDidUpdate != "function" || l === e10.memoizedProps && f === e10.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e10.memoizedProps && f === e10.memoizedState || (t.flags |= 1024), n = false);
    }
    return qf(e10, t, r, n, a, i);
  }
  function qf(e10, t, r, n, i, a) {
    sy(e10, t);
    var o = (t.flags & 128) !== 0;
    if (!n && !o) return i && ov(t, r, false), pn(e10, t, a);
    n = t.stateNode, Y6.current = t;
    var l = o && typeof r.getDerivedStateFromError != "function" ? null : n.render();
    return t.flags |= 1, e10 !== null && o ? (t.child = Aa(t, e10.child, null, a), t.child = Aa(t, null, l, a)) : Ft(e10, t, l, a), t.memoizedState = n.state, i && ov(t, r, true), t.child;
  }
  function uy(e10) {
    var t = e10.stateNode;
    t.pendingContext ? av(e10, t.pendingContext, t.pendingContext !== t.context) : t.context && av(e10, t.context, false), Lh(e10, t.containerInfo);
  }
  function kv(e10, t, r, n, i) {
    return _a(), Eh(i), t.flags |= 256, Ft(e10, t, r, n), t.child;
  }
  var Gf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Kf(e10) {
    return { baseLanes: e10, cachePool: null, transitions: null };
  }
  function cy(e10, t, r) {
    var n = t.pendingProps, i = Oe.current, a = false, o = (t.flags & 128) !== 0, l;
    if ((l = o) || (l = e10 !== null && e10.memoizedState === null ? false : (i & 2) !== 0), l ? (a = true, t.flags &= -129) : (e10 === null || e10.memoizedState !== null) && (i |= 1), Ne(Oe, i & 1), e10 === null) return Uf(t), e10 = t.memoizedState, e10 !== null && (e10 = e10.dehydrated, e10 !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e10.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = n.children, e10 = n.fallback, a ? (n = t.mode, a = t.child, o = { mode: "hidden", children: o }, (n & 1) === 0 && a !== null ? (a.childLanes = 0, a.pendingProps = o) : a = $u(o, n, 0, null), e10 = Mi(e10, n, r, null), a.return = t, e10.return = t, a.sibling = e10, t.child = a, t.child.memoizedState = Kf(r), t.memoizedState = Gf, e10) : zh(t, o));
    if (i = e10.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return q6(e10, t, o, n, l, i, r);
    if (a) {
      a = n.fallback, o = t.mode, i = e10.child, l = i.sibling;
      var s = { mode: "hidden", children: n.children };
      return (o & 1) === 0 && t.child !== i ? (n = t.child, n.childLanes = 0, n.pendingProps = s, t.deletions = null) : (n = Kn(i, s), n.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? a = Kn(l, a) : (a = Mi(a, o, r, null), a.flags |= 2), a.return = t, n.return = t, n.sibling = a, t.child = n, n = a, a = t.child, o = e10.child.memoizedState, o = o === null ? Kf(r) : { baseLanes: o.baseLanes | r, cachePool: null, transitions: o.transitions }, a.memoizedState = o, a.childLanes = e10.childLanes & ~r, t.memoizedState = Gf, n;
    }
    return a = e10.child, e10 = a.sibling, n = Kn(a, { mode: "visible", children: n.children }), (t.mode & 1) === 0 && (n.lanes = r), n.return = t, n.sibling = null, e10 !== null && (r = t.deletions, r === null ? (t.deletions = [e10], t.flags |= 16) : r.push(e10)), t.child = n, t.memoizedState = null, n;
  }
  function zh(e10, t) {
    return t = $u({ mode: "visible", children: t }, e10.mode, 0, null), t.return = e10, e10.child = t;
  }
  function Bs(e10, t, r, n) {
    return n !== null && Eh(n), Aa(t, e10.child, null, r), e10 = zh(t, t.pendingProps.children), e10.flags |= 2, t.memoizedState = null, e10;
  }
  function q6(e10, t, r, n, i, a, o) {
    if (r) return t.flags & 256 ? (t.flags &= -257, n = uf(Error(O(422))), Bs(e10, t, o, n)) : t.memoizedState !== null ? (t.child = e10.child, t.flags |= 128, null) : (a = n.fallback, i = t.mode, n = $u({ mode: "visible", children: n.children }, i, 0, null), a = Mi(a, i, o, null), a.flags |= 2, n.return = t, a.return = t, n.sibling = a, t.child = n, (t.mode & 1) !== 0 && Aa(t, e10.child, null, o), t.child.memoizedState = Kf(o), t.memoizedState = Gf, a);
    if ((t.mode & 1) === 0) return Bs(e10, t, o, null);
    if (i.data === "$!") {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var l = n.dgst;
      return n = l, a = Error(O(419)), n = uf(a, n, void 0), Bs(e10, t, o, n);
    }
    if (l = (o & e10.childLanes) !== 0, Wt || l) {
      if (n = it, n !== null) {
        switch (o & -o) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        i = (i & (n.suspendedLanes | o)) !== 0 ? 0 : i, i !== 0 && i !== a.retryLane && (a.retryLane = i, hn(e10, i), Pr(n, e10, i, -1));
      }
      return Bh(), n = uf(Error(O(421))), Bs(e10, t, o, n);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e10.child, t = oE.bind(null, e10), i._reactRetry = t, null) : (e10 = a.treeContext, Zt = Wn(i.nextSibling), Jt = t, Fe = true, Lr = null, e10 !== null && (sr[ur++] = sn, sr[ur++] = un, sr[ur++] = _i, sn = e10.id, un = e10.overflow, _i = t), t = zh(t, n.children), t.flags |= 4096, t);
  }
  function Ev(e10, t, r) {
    e10.lanes |= t;
    var n = e10.alternate;
    n !== null && (n.lanes |= t), Hf(e10.return, t, r);
  }
  function cf(e10, t, r, n, i) {
    var a = e10.memoizedState;
    a === null ? e10.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: n, tail: r, tailMode: i } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = n, a.tail = r, a.tailMode = i);
  }
  function dy(e10, t, r) {
    var n = t.pendingProps, i = n.revealOrder, a = n.tail;
    if (Ft(e10, t, n.children, r), n = Oe.current, (n & 2) !== 0) n = n & 1 | 2, t.flags |= 128;
    else {
      if (e10 !== null && (e10.flags & 128) !== 0) e: for (e10 = t.child; e10 !== null; ) {
        if (e10.tag === 13) e10.memoizedState !== null && Ev(e10, r, t);
        else if (e10.tag === 19) Ev(e10, r, t);
        else if (e10.child !== null) {
          e10.child.return = e10, e10 = e10.child;
          continue;
        }
        if (e10 === t) break e;
        for (; e10.sibling === null; ) {
          if (e10.return === null || e10.return === t) break e;
          e10 = e10.return;
        }
        e10.sibling.return = e10.return, e10 = e10.sibling;
      }
      n &= 1;
    }
    if (Ne(Oe, n), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (r = t.child, i = null; r !== null; ) e10 = r.alternate, e10 !== null && yu(e10) === null && (i = r), r = r.sibling;
        r = i, r === null ? (i = t.child, t.child = null) : (i = r.sibling, r.sibling = null), cf(t, false, i, r, a);
        break;
      case "backwards":
        for (r = null, i = t.child, t.child = null; i !== null; ) {
          if (e10 = i.alternate, e10 !== null && yu(e10) === null) {
            t.child = i;
            break;
          }
          e10 = i.sibling, i.sibling = r, r = i, i = e10;
        }
        cf(t, true, r, null, a);
        break;
      case "together":
        cf(t, false, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Zs(e10, t) {
    (t.mode & 1) === 0 && e10 !== null && (e10.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function pn(e10, t, r) {
    if (e10 !== null && (t.dependencies = e10.dependencies), Ti |= t.lanes, (r & t.childLanes) === 0) return null;
    if (e10 !== null && t.child !== e10.child) throw Error(O(153));
    if (t.child !== null) {
      for (e10 = t.child, r = Kn(e10, e10.pendingProps), t.child = r, r.return = t; e10.sibling !== null; ) e10 = e10.sibling, r = r.sibling = Kn(e10, e10.pendingProps), r.return = t;
      r.sibling = null;
    }
    return t.child;
  }
  function G6(e10, t, r) {
    switch (t.tag) {
      case 3:
        uy(t), _a();
        break;
      case 5:
        z1(t);
        break;
      case 1:
        qt(t.type) && fu(t);
        break;
      case 4:
        Lh(t, t.stateNode.containerInfo);
        break;
      case 10:
        var n = t.type._context, i = t.memoizedProps.value;
        Ne(mu, n._currentValue), n._currentValue = i;
        break;
      case 13:
        if (n = t.memoizedState, n !== null) return n.dehydrated !== null ? (Ne(Oe, Oe.current & 1), t.flags |= 128, null) : (r & t.child.childLanes) !== 0 ? cy(e10, t, r) : (Ne(Oe, Oe.current & 1), e10 = pn(e10, t, r), e10 !== null ? e10.sibling : null);
        Ne(Oe, Oe.current & 1);
        break;
      case 19:
        if (n = (r & t.childLanes) !== 0, (e10.flags & 128) !== 0) {
          if (n) return dy(e10, t, r);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ne(Oe, Oe.current), n) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ly(e10, t, r);
    }
    return pn(e10, t, r);
  }
  var fy, Xf, hy, py;
  fy = function(e10, t) {
    for (var r = t.child; r !== null; ) {
      if (r.tag === 5 || r.tag === 6) e10.appendChild(r.stateNode);
      else if (r.tag !== 4 && r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === t) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === t) return;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
  };
  Xf = function() {
  };
  hy = function(e10, t, r, n) {
    var i = e10.memoizedProps;
    if (i !== n) {
      e10 = t.stateNode, Ni(Wr.current);
      var a = null;
      switch (r) {
        case "input":
          i = yf(e10, i), n = yf(e10, n), a = [];
          break;
        case "select":
          i = je({}, i, { value: void 0 }), n = je({}, n, { value: void 0 }), a = [];
          break;
        case "textarea":
          i = bf(e10, i), n = bf(e10, n), a = [];
          break;
        default:
          typeof i.onClick != "function" && typeof n.onClick == "function" && (e10.onclick = cu);
      }
      Ef(r, n);
      var o;
      r = null;
      for (u in i) if (!n.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) if (u === "style") {
        var l = i[u];
        for (o in l) l.hasOwnProperty(o) && (r || (r = {}), r[o] = "");
      } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (qo.hasOwnProperty(u) ? a || (a = []) : (a = a || []).push(u, null));
      for (u in n) {
        var s = n[u];
        if (l = i?.[u], n.hasOwnProperty(u) && s !== l && (s != null || l != null)) if (u === "style") if (l) {
          for (o in l) !l.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (r || (r = {}), r[o] = "");
          for (o in s) s.hasOwnProperty(o) && l[o] !== s[o] && (r || (r = {}), r[o] = s[o]);
        } else r || (a || (a = []), a.push(u, r)), r = s;
        else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, l = l ? l.__html : void 0, s != null && l !== s && (a = a || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (a = a || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (qo.hasOwnProperty(u) ? (s != null && u === "onScroll" && Le("scroll", e10), a || l === s || (a = [])) : (a = a || []).push(u, s));
      }
      r && (a = a || []).push("style", r);
      var u = a;
      (t.updateQueue = u) && (t.flags |= 4);
    }
  };
  py = function(e10, t, r, n) {
    r !== n && (t.flags |= 4);
  };
  function Po(e10, t) {
    if (!Fe) switch (e10.tailMode) {
      case "hidden":
        t = e10.tail;
        for (var r = null; t !== null; ) t.alternate !== null && (r = t), t = t.sibling;
        r === null ? e10.tail = null : r.sibling = null;
        break;
      case "collapsed":
        r = e10.tail;
        for (var n = null; r !== null; ) r.alternate !== null && (n = r), r = r.sibling;
        n === null ? t || e10.tail === null ? e10.tail = null : e10.tail.sibling = null : n.sibling = null;
    }
  }
  function kt(e10) {
    var t = e10.alternate !== null && e10.alternate.child === e10.child, r = 0, n = 0;
    if (t) for (var i = e10.child; i !== null; ) r |= i.lanes | i.childLanes, n |= i.subtreeFlags & 14680064, n |= i.flags & 14680064, i.return = e10, i = i.sibling;
    else for (i = e10.child; i !== null; ) r |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = e10, i = i.sibling;
    return e10.subtreeFlags |= n, e10.childLanes = r, t;
  }
  function K6(e10, t, r) {
    var n = t.pendingProps;
    switch (kh(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return kt(t), null;
      case 1:
        return qt(t.type) && du(), kt(t), null;
      case 3:
        return n = t.stateNode, Ta(), Me(Yt), Me(Rt), Ph(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e10 === null || e10.child === null) && (Us(t) ? t.flags |= 4 : e10 === null || e10.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Lr !== null && (ih(Lr), Lr = null))), Xf(e10, t), kt(t), null;
      case 5:
        Mh(t);
        var i = Ni(al.current);
        if (r = t.type, e10 !== null && t.stateNode != null) hy(e10, t, r, n, i), e10.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(O(166));
            return kt(t), null;
          }
          if (e10 = Ni(Wr.current), Us(t)) {
            n = t.stateNode, r = t.type;
            var a = t.memoizedProps;
            switch (n[Br] = t, n[nl] = a, e10 = (t.mode & 1) !== 0, r) {
              case "dialog":
                Le("cancel", n), Le("close", n);
                break;
              case "iframe":
              case "object":
              case "embed":
                Le("load", n);
                break;
              case "video":
              case "audio":
                for (i = 0; i < zo.length; i++) Le(zo[i], n);
                break;
              case "source":
                Le("error", n);
                break;
              case "img":
              case "image":
              case "link":
                Le("error", n), Le("load", n);
                break;
              case "details":
                Le("toggle", n);
                break;
              case "input":
                Pg(n, a), Le("invalid", n);
                break;
              case "select":
                n._wrapperState = { wasMultiple: !!a.multiple }, Le("invalid", n);
                break;
              case "textarea":
                Ag(n, a), Le("invalid", n);
            }
            Ef(r, a), i = null;
            for (var o in a) if (a.hasOwnProperty(o)) {
              var l = a[o];
              o === "children" ? typeof l == "string" ? n.textContent !== l && (a.suppressHydrationWarning !== true && js(n.textContent, l, e10), i = ["children", l]) : typeof l == "number" && n.textContent !== "" + l && (a.suppressHydrationWarning !== true && js(n.textContent, l, e10), i = ["children", "" + l]) : qo.hasOwnProperty(o) && l != null && o === "onScroll" && Le("scroll", n);
            }
            switch (r) {
              case "input":
                Ns(n), _g(n, a, true);
                break;
              case "textarea":
                Ns(n), Tg(n);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (n.onclick = cu);
            }
            n = i, t.updateQueue = n, n !== null && (t.flags |= 4);
          } else {
            o = i.nodeType === 9 ? i : i.ownerDocument, e10 === "http://www.w3.org/1999/xhtml" && (e10 = Hv(r)), e10 === "http://www.w3.org/1999/xhtml" ? r === "script" ? (e10 = o.createElement("div"), e10.innerHTML = "<script><\/script>", e10 = e10.removeChild(e10.firstChild)) : typeof n.is == "string" ? e10 = o.createElement(r, { is: n.is }) : (e10 = o.createElement(r), r === "select" && (o = e10, n.multiple ? o.multiple = true : n.size && (o.size = n.size))) : e10 = o.createElementNS(e10, r), e10[Br] = t, e10[nl] = n, fy(e10, t, false, false), t.stateNode = e10;
            e: {
              switch (o = Rf(r, n), r) {
                case "dialog":
                  Le("cancel", e10), Le("close", e10), i = n;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Le("load", e10), i = n;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < zo.length; i++) Le(zo[i], e10);
                  i = n;
                  break;
                case "source":
                  Le("error", e10), i = n;
                  break;
                case "img":
                case "image":
                case "link":
                  Le("error", e10), Le("load", e10), i = n;
                  break;
                case "details":
                  Le("toggle", e10), i = n;
                  break;
                case "input":
                  Pg(e10, n), i = yf(e10, n), Le("invalid", e10);
                  break;
                case "option":
                  i = n;
                  break;
                case "select":
                  e10._wrapperState = { wasMultiple: !!n.multiple }, i = je({}, n, { value: void 0 }), Le("invalid", e10);
                  break;
                case "textarea":
                  Ag(e10, n), i = bf(e10, n), Le("invalid", e10);
                  break;
                default:
                  i = n;
              }
              Ef(r, i), l = i;
              for (a in l) if (l.hasOwnProperty(a)) {
                var s = l[a];
                a === "style" ? Wv(e10, s) : a === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Bv(e10, s)) : a === "children" ? typeof s == "string" ? (r !== "textarea" || s !== "") && Go(e10, s) : typeof s == "number" && Go(e10, "" + s) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (qo.hasOwnProperty(a) ? s != null && a === "onScroll" && Le("scroll", e10) : s != null && lh(e10, a, s, o));
              }
              switch (r) {
                case "input":
                  Ns(e10), _g(e10, n, false);
                  break;
                case "textarea":
                  Ns(e10), Tg(e10);
                  break;
                case "option":
                  n.value != null && e10.setAttribute("value", "" + Xn(n.value));
                  break;
                case "select":
                  e10.multiple = !!n.multiple, a = n.value, a != null ? Ra(e10, !!n.multiple, a, false) : n.defaultValue != null && Ra(e10, !!n.multiple, n.defaultValue, true);
                  break;
                default:
                  typeof i.onClick == "function" && (e10.onclick = cu);
              }
              switch (r) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  n = !!n.autoFocus;
                  break e;
                case "img":
                  n = true;
                  break e;
                default:
                  n = false;
              }
            }
            n && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return kt(t), null;
      case 6:
        if (e10 && t.stateNode != null) py(e10, t, e10.memoizedProps, n);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(O(166));
          if (r = Ni(al.current), Ni(Wr.current), Us(t)) {
            if (n = t.stateNode, r = t.memoizedProps, n[Br] = t, (a = n.nodeValue !== r) && (e10 = Jt, e10 !== null)) switch (e10.tag) {
              case 3:
                js(n.nodeValue, r, (e10.mode & 1) !== 0);
                break;
              case 5:
                e10.memoizedProps.suppressHydrationWarning !== true && js(n.nodeValue, r, (e10.mode & 1) !== 0);
            }
            a && (t.flags |= 4);
          } else n = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(n), n[Br] = t, t.stateNode = n;
        }
        return kt(t), null;
      case 13:
        if (Me(Oe), n = t.memoizedState, e10 === null || e10.memoizedState !== null && e10.memoizedState.dehydrated !== null) {
          if (Fe && Zt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) _1(), _a(), t.flags |= 98560, a = false;
          else if (a = Us(t), n !== null && n.dehydrated !== null) {
            if (e10 === null) {
              if (!a) throw Error(O(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(O(317));
              a[Br] = t;
            } else _a(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            kt(t), a = false;
          } else Lr !== null && (ih(Lr), Lr = null), a = true;
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = r, t) : (n = n !== null, n !== (e10 !== null && e10.memoizedState !== null) && n && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e10 === null || (Oe.current & 1) !== 0 ? rt === 0 && (rt = 3) : Bh())), t.updateQueue !== null && (t.flags |= 4), kt(t), null);
      case 4:
        return Ta(), Xf(e10, t), e10 === null && tl(t.stateNode.containerInfo), kt(t), null;
      case 10:
        return Ch(t.type._context), kt(t), null;
      case 17:
        return qt(t.type) && du(), kt(t), null;
      case 19:
        if (Me(Oe), a = t.memoizedState, a === null) return kt(t), null;
        if (n = (t.flags & 128) !== 0, o = a.rendering, o === null) if (n) Po(a, false);
        else {
          if (rt !== 0 || e10 !== null && (e10.flags & 128) !== 0) for (e10 = t.child; e10 !== null; ) {
            if (o = yu(e10), o !== null) {
              for (t.flags |= 128, Po(a, false), n = o.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), t.subtreeFlags = 0, n = r, r = t.child; r !== null; ) a = r, e10 = n, a.flags &= 14680066, o = a.alternate, o === null ? (a.childLanes = 0, a.lanes = e10, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = o.childLanes, a.lanes = o.lanes, a.child = o.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = o.memoizedProps, a.memoizedState = o.memoizedState, a.updateQueue = o.updateQueue, a.type = o.type, e10 = o.dependencies, a.dependencies = e10 === null ? null : { lanes: e10.lanes, firstContext: e10.firstContext }), r = r.sibling;
              return Ne(Oe, Oe.current & 1 | 2), t.child;
            }
            e10 = e10.sibling;
          }
          a.tail !== null && qe() > $a && (t.flags |= 128, n = true, Po(a, false), t.lanes = 4194304);
        }
        else {
          if (!n) if (e10 = yu(o), e10 !== null) {
            if (t.flags |= 128, n = true, r = e10.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), Po(a, true), a.tail === null && a.tailMode === "hidden" && !o.alternate && !Fe) return kt(t), null;
          } else 2 * qe() - a.renderingStartTime > $a && r !== 1073741824 && (t.flags |= 128, n = true, Po(a, false), t.lanes = 4194304);
          a.isBackwards ? (o.sibling = t.child, t.child = o) : (r = a.last, r !== null ? r.sibling = o : t.child = o, a.last = o);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = qe(), t.sibling = null, r = Oe.current, Ne(Oe, n ? r & 1 | 2 : r & 1), t) : (kt(t), null);
      case 22:
      case 23:
        return Hh(), n = t.memoizedState !== null, e10 !== null && e10.memoizedState !== null !== n && (t.flags |= 8192), n && (t.mode & 1) !== 0 ? (Qt & 1073741824) !== 0 && (kt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : kt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(O(156, t.tag));
  }
  function X6(e10, t) {
    switch (kh(t), t.tag) {
      case 1:
        return qt(t.type) && du(), e10 = t.flags, e10 & 65536 ? (t.flags = e10 & -65537 | 128, t) : null;
      case 3:
        return Ta(), Me(Yt), Me(Rt), Ph(), e10 = t.flags, (e10 & 65536) !== 0 && (e10 & 128) === 0 ? (t.flags = e10 & -65537 | 128, t) : null;
      case 5:
        return Mh(t), null;
      case 13:
        if (Me(Oe), e10 = t.memoizedState, e10 !== null && e10.dehydrated !== null) {
          if (t.alternate === null) throw Error(O(340));
          _a();
        }
        return e10 = t.flags, e10 & 65536 ? (t.flags = e10 & -65537 | 128, t) : null;
      case 19:
        return Me(Oe), null;
      case 4:
        return Ta(), null;
      case 10:
        return Ch(t.type._context), null;
      case 22:
      case 23:
        return Hh(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Vs = false, Et = false, Q6 = typeof WeakSet == "function" ? WeakSet : Set, W = null;
  function ka(e10, t) {
    var r = e10.ref;
    if (r !== null) if (typeof r == "function") try {
      r(null);
    } catch (n) {
      Ue(e10, t, n);
    }
    else r.current = null;
  }
  function Qf(e10, t, r) {
    try {
      r();
    } catch (n) {
      Ue(e10, t, n);
    }
  }
  var Rv = false;
  function Z6(e10, t) {
    if (Tf = lu, e10 = w1(), xh(e10)) {
      if ("selectionStart" in e10) var r = { start: e10.selectionStart, end: e10.selectionEnd };
      else e: {
        r = (r = e10.ownerDocument) && r.defaultView || window;
        var n = r.getSelection && r.getSelection();
        if (n && n.rangeCount !== 0) {
          r = n.anchorNode;
          var i = n.anchorOffset, a = n.focusNode;
          n = n.focusOffset;
          try {
            r.nodeType, a.nodeType;
          } catch {
            r = null;
            break e;
          }
          var o = 0, l = -1, s = -1, u = 0, c = 0, d = e10, f = null;
          t: for (; ; ) {
            for (var p; d !== r || i !== 0 && d.nodeType !== 3 || (l = o + i), d !== a || n !== 0 && d.nodeType !== 3 || (s = o + n), d.nodeType === 3 && (o += d.nodeValue.length), (p = d.firstChild) !== null; ) f = d, d = p;
            for (; ; ) {
              if (d === e10) break t;
              if (f === r && ++u === i && (l = o), f === a && ++c === n && (s = o), (p = d.nextSibling) !== null) break;
              d = f, f = d.parentNode;
            }
            d = p;
          }
          r = l === -1 || s === -1 ? null : { start: l, end: s };
        } else r = null;
      }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (Ff = { focusedElem: e10, selectionRange: r }, lu = false, W = t; W !== null; ) if (t = W, e10 = t.child, (t.subtreeFlags & 1028) !== 0 && e10 !== null) e10.return = t, W = e10;
    else for (; W !== null; ) {
      t = W;
      try {
        var v = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (v !== null) {
              var y = v.memoizedProps, g = v.memoizedState, m = t.stateNode, h = m.getSnapshotBeforeUpdate(t.elementType === t.type ? y : Dr(t.type, y), g);
              m.__reactInternalSnapshotBeforeUpdate = h;
            }
            break;
          case 3:
            var w = t.stateNode.containerInfo;
            w.nodeType === 1 ? w.textContent = "" : w.nodeType === 9 && w.documentElement && w.removeChild(w.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(O(163));
        }
      } catch (b) {
        Ue(t, t.return, b);
      }
      if (e10 = t.sibling, e10 !== null) {
        e10.return = t.return, W = e10;
        break;
      }
      W = t.return;
    }
    return v = Rv, Rv = false, v;
  }
  function Vo(e10, t, r) {
    var n = t.updateQueue;
    if (n = n !== null ? n.lastEffect : null, n !== null) {
      var i = n = n.next;
      do {
        if ((i.tag & e10) === e10) {
          var a = i.destroy;
          i.destroy = void 0, a !== void 0 && Qf(t, r, a);
        }
        i = i.next;
      } while (i !== n);
    }
  }
  function Tu(e10, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var r = t = t.next;
      do {
        if ((r.tag & e10) === e10) {
          var n = r.create;
          r.destroy = n();
        }
        r = r.next;
      } while (r !== t);
    }
  }
  function Zf(e10) {
    var t = e10.ref;
    if (t !== null) {
      var r = e10.stateNode;
      switch (e10.tag) {
        case 5:
          e10 = r;
          break;
        default:
          e10 = r;
      }
      typeof t == "function" ? t(e10) : t.current = e10;
    }
  }
  function my(e10) {
    var t = e10.alternate;
    t !== null && (e10.alternate = null, my(t)), e10.child = null, e10.deletions = null, e10.sibling = null, e10.tag === 5 && (t = e10.stateNode, t !== null && (delete t[Br], delete t[nl], delete t[Of], delete t[T6], delete t[F6])), e10.stateNode = null, e10.return = null, e10.dependencies = null, e10.memoizedProps = null, e10.memoizedState = null, e10.pendingProps = null, e10.stateNode = null, e10.updateQueue = null;
  }
  function gy(e10) {
    return e10.tag === 5 || e10.tag === 3 || e10.tag === 4;
  }
  function Sv(e10) {
    e: for (; ; ) {
      for (; e10.sibling === null; ) {
        if (e10.return === null || gy(e10.return)) return null;
        e10 = e10.return;
      }
      for (e10.sibling.return = e10.return, e10 = e10.sibling; e10.tag !== 5 && e10.tag !== 6 && e10.tag !== 18; ) {
        if (e10.flags & 2 || e10.child === null || e10.tag === 4) continue e;
        e10.child.return = e10, e10 = e10.child;
      }
      if (!(e10.flags & 2)) return e10.stateNode;
    }
  }
  function Jf(e10, t, r) {
    var n = e10.tag;
    if (n === 5 || n === 6) e10 = e10.stateNode, t ? r.nodeType === 8 ? r.parentNode.insertBefore(e10, t) : r.insertBefore(e10, t) : (r.nodeType === 8 ? (t = r.parentNode, t.insertBefore(e10, r)) : (t = r, t.appendChild(e10)), r = r._reactRootContainer, r != null || t.onclick !== null || (t.onclick = cu));
    else if (n !== 4 && (e10 = e10.child, e10 !== null)) for (Jf(e10, t, r), e10 = e10.sibling; e10 !== null; ) Jf(e10, t, r), e10 = e10.sibling;
  }
  function eh(e10, t, r) {
    var n = e10.tag;
    if (n === 5 || n === 6) e10 = e10.stateNode, t ? r.insertBefore(e10, t) : r.appendChild(e10);
    else if (n !== 4 && (e10 = e10.child, e10 !== null)) for (eh(e10, t, r), e10 = e10.sibling; e10 !== null; ) eh(e10, t, r), e10 = e10.sibling;
  }
  var ft = null, Nr = false;
  function Fn(e10, t, r) {
    for (r = r.child; r !== null; ) vy(e10, t, r), r = r.sibling;
  }
  function vy(e10, t, r) {
    if (Vr && typeof Vr.onCommitFiberUnmount == "function") try {
      Vr.onCommitFiberUnmount(Cu, r);
    } catch {
    }
    switch (r.tag) {
      case 5:
        Et || ka(r, t);
      case 6:
        var n = ft, i = Nr;
        ft = null, Fn(e10, t, r), ft = n, Nr = i, ft !== null && (Nr ? (e10 = ft, r = r.stateNode, e10.nodeType === 8 ? e10.parentNode.removeChild(r) : e10.removeChild(r)) : ft.removeChild(r.stateNode));
        break;
      case 18:
        ft !== null && (Nr ? (e10 = ft, r = r.stateNode, e10.nodeType === 8 ? rf(e10.parentNode, r) : e10.nodeType === 1 && rf(e10, r), Zo(e10)) : rf(ft, r.stateNode));
        break;
      case 4:
        n = ft, i = Nr, ft = r.stateNode.containerInfo, Nr = true, Fn(e10, t, r), ft = n, Nr = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Et && (n = r.updateQueue, n !== null && (n = n.lastEffect, n !== null))) {
          i = n = n.next;
          do {
            var a = i, o = a.destroy;
            a = a.tag, o !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && Qf(r, t, o), i = i.next;
          } while (i !== n);
        }
        Fn(e10, t, r);
        break;
      case 1:
        if (!Et && (ka(r, t), n = r.stateNode, typeof n.componentWillUnmount == "function")) try {
          n.props = r.memoizedProps, n.state = r.memoizedState, n.componentWillUnmount();
        } catch (l) {
          Ue(r, t, l);
        }
        Fn(e10, t, r);
        break;
      case 21:
        Fn(e10, t, r);
        break;
      case 22:
        r.mode & 1 ? (Et = (n = Et) || r.memoizedState !== null, Fn(e10, t, r), Et = n) : Fn(e10, t, r);
        break;
      default:
        Fn(e10, t, r);
    }
  }
  function Cv(e10) {
    var t = e10.updateQueue;
    if (t !== null) {
      e10.updateQueue = null;
      var r = e10.stateNode;
      r === null && (r = e10.stateNode = new Q6()), t.forEach(function(n) {
        var i = lE.bind(null, e10, n);
        r.has(n) || (r.add(n), n.then(i, i));
      });
    }
  }
  function Cr(e10, t) {
    var r = t.deletions;
    if (r !== null) for (var n = 0; n < r.length; n++) {
      var i = r[n];
      try {
        var a = e10, o = t, l = o;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              ft = l.stateNode, Nr = false;
              break e;
            case 3:
              ft = l.stateNode.containerInfo, Nr = true;
              break e;
            case 4:
              ft = l.stateNode.containerInfo, Nr = true;
              break e;
          }
          l = l.return;
        }
        if (ft === null) throw Error(O(160));
        vy(a, o, i), ft = null, Nr = false;
        var s = i.alternate;
        s !== null && (s.return = null), i.return = null;
      } catch (u) {
        Ue(i, t, u);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) yy(t, e10), t = t.sibling;
  }
  function yy(e10, t) {
    var r = e10.alternate, n = e10.flags;
    switch (e10.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Cr(t, e10), Ur(e10), n & 4) {
          try {
            Vo(3, e10, e10.return), Tu(3, e10);
          } catch (y) {
            Ue(e10, e10.return, y);
          }
          try {
            Vo(5, e10, e10.return);
          } catch (y) {
            Ue(e10, e10.return, y);
          }
        }
        break;
      case 1:
        Cr(t, e10), Ur(e10), n & 512 && r !== null && ka(r, r.return);
        break;
      case 5:
        if (Cr(t, e10), Ur(e10), n & 512 && r !== null && ka(r, r.return), e10.flags & 32) {
          var i = e10.stateNode;
          try {
            Go(i, "");
          } catch (y) {
            Ue(e10, e10.return, y);
          }
        }
        if (n & 4 && (i = e10.stateNode, i != null)) {
          var a = e10.memoizedProps, o = r !== null ? r.memoizedProps : a, l = e10.type, s = e10.updateQueue;
          if (e10.updateQueue = null, s !== null) try {
            l === "input" && a.type === "radio" && a.name != null && jv(i, a), Rf(l, o);
            var u = Rf(l, a);
            for (o = 0; o < s.length; o += 2) {
              var c = s[o], d = s[o + 1];
              c === "style" ? Wv(i, d) : c === "dangerouslySetInnerHTML" ? Bv(i, d) : c === "children" ? Go(i, d) : lh(i, c, d, u);
            }
            switch (l) {
              case "input":
                wf(i, a);
                break;
              case "textarea":
                Uv(i, a);
                break;
              case "select":
                var f = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var p = a.value;
                p != null ? Ra(i, !!a.multiple, p, false) : f !== !!a.multiple && (a.defaultValue != null ? Ra(i, !!a.multiple, a.defaultValue, true) : Ra(i, !!a.multiple, a.multiple ? [] : "", false));
            }
            i[nl] = a;
          } catch (y) {
            Ue(e10, e10.return, y);
          }
        }
        break;
      case 6:
        if (Cr(t, e10), Ur(e10), n & 4) {
          if (e10.stateNode === null) throw Error(O(162));
          i = e10.stateNode, a = e10.memoizedProps;
          try {
            i.nodeValue = a;
          } catch (y) {
            Ue(e10, e10.return, y);
          }
        }
        break;
      case 3:
        if (Cr(t, e10), Ur(e10), n & 4 && r !== null && r.memoizedState.isDehydrated) try {
          Zo(t.containerInfo);
        } catch (y) {
          Ue(e10, e10.return, y);
        }
        break;
      case 4:
        Cr(t, e10), Ur(e10);
        break;
      case 13:
        Cr(t, e10), Ur(e10), i = e10.child, i.flags & 8192 && (a = i.memoizedState !== null, i.stateNode.isHidden = a, !a || i.alternate !== null && i.alternate.memoizedState !== null || (jh = qe())), n & 4 && Cv(e10);
        break;
      case 22:
        if (c = r !== null && r.memoizedState !== null, e10.mode & 1 ? (Et = (u = Et) || c, Cr(t, e10), Et = u) : Cr(t, e10), Ur(e10), n & 8192) {
          if (u = e10.memoizedState !== null, (e10.stateNode.isHidden = u) && !c && (e10.mode & 1) !== 0) for (W = e10, c = e10.child; c !== null; ) {
            for (d = W = c; W !== null; ) {
              switch (f = W, p = f.child, f.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Vo(4, f, f.return);
                  break;
                case 1:
                  ka(f, f.return);
                  var v = f.stateNode;
                  if (typeof v.componentWillUnmount == "function") {
                    n = f, r = f.return;
                    try {
                      t = n, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount();
                    } catch (y) {
                      Ue(n, r, y);
                    }
                  }
                  break;
                case 5:
                  ka(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    Nv(d);
                    continue;
                  }
              }
              p !== null ? (p.return = f, W = p) : Nv(d);
            }
            c = c.sibling;
          }
          e: for (c = null, d = e10; ; ) {
            if (d.tag === 5) {
              if (c === null) {
                c = d;
                try {
                  i = d.stateNode, u ? (a = i.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (l = d.stateNode, s = d.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null, l.style.display = Vv("display", o));
                } catch (y) {
                  Ue(e10, e10.return, y);
                }
              }
            } else if (d.tag === 6) {
              if (c === null) try {
                d.stateNode.nodeValue = u ? "" : d.memoizedProps;
              } catch (y) {
                Ue(e10, e10.return, y);
              }
            } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e10) && d.child !== null) {
              d.child.return = d, d = d.child;
              continue;
            }
            if (d === e10) break e;
            for (; d.sibling === null; ) {
              if (d.return === null || d.return === e10) break e;
              c === d && (c = null), d = d.return;
            }
            c === d && (c = null), d.sibling.return = d.return, d = d.sibling;
          }
        }
        break;
      case 19:
        Cr(t, e10), Ur(e10), n & 4 && Cv(e10);
        break;
      case 21:
        break;
      default:
        Cr(t, e10), Ur(e10);
    }
  }
  function Ur(e10) {
    var t = e10.flags;
    if (t & 2) {
      try {
        e: {
          for (var r = e10.return; r !== null; ) {
            if (gy(r)) {
              var n = r;
              break e;
            }
            r = r.return;
          }
          throw Error(O(160));
        }
        switch (n.tag) {
          case 5:
            var i = n.stateNode;
            n.flags & 32 && (Go(i, ""), n.flags &= -33);
            var a = Sv(e10);
            eh(e10, a, i);
            break;
          case 3:
          case 4:
            var o = n.stateNode.containerInfo, l = Sv(e10);
            Jf(e10, l, o);
            break;
          default:
            throw Error(O(161));
        }
      } catch (s) {
        Ue(e10, e10.return, s);
      }
      e10.flags &= -3;
    }
    t & 4096 && (e10.flags &= -4097);
  }
  function J6(e10, t, r) {
    W = e10, wy(e10, t, r);
  }
  function wy(e10, t, r) {
    for (var n = (e10.mode & 1) !== 0; W !== null; ) {
      var i = W, a = i.child;
      if (i.tag === 22 && n) {
        var o = i.memoizedState !== null || Vs;
        if (!o) {
          var l = i.alternate, s = l !== null && l.memoizedState !== null || Et;
          l = Vs;
          var u = Et;
          if (Vs = o, (Et = s) && !u) for (W = i; W !== null; ) o = W, s = o.child, o.tag === 22 && o.memoizedState !== null ? Lv(i) : s !== null ? (s.return = o, W = s) : Lv(i);
          for (; a !== null; ) W = a, wy(a, t, r), a = a.sibling;
          W = i, Vs = l, Et = u;
        }
        Dv(e10, t, r);
      } else (i.subtreeFlags & 8772) !== 0 && a !== null ? (a.return = i, W = a) : Dv(e10, t, r);
    }
  }
  function Dv(e10) {
    for (; W !== null; ) {
      var t = W;
      if ((t.flags & 8772) !== 0) {
        var r = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Et || Tu(5, t);
              break;
            case 1:
              var n = t.stateNode;
              if (t.flags & 4 && !Et) if (r === null) n.componentDidMount();
              else {
                var i = t.elementType === t.type ? r.memoizedProps : Dr(t.type, r.memoizedProps);
                n.componentDidUpdate(i, r.memoizedState, n.__reactInternalSnapshotBeforeUpdate);
              }
              var a = t.updateQueue;
              a !== null && dv(t, a, n);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (r = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    r = t.child.stateNode;
                    break;
                  case 1:
                    r = t.child.stateNode;
                }
                dv(t, o, r);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (r === null && t.flags & 4) {
                r = l;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && r.focus();
                    break;
                  case "img":
                    s.src && (r.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var c = u.memoizedState;
                  if (c !== null) {
                    var d = c.dehydrated;
                    d !== null && Zo(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(O(163));
          }
          Et || t.flags & 512 && Zf(t);
        } catch (f) {
          Ue(t, t.return, f);
        }
      }
      if (t === e10) {
        W = null;
        break;
      }
      if (r = t.sibling, r !== null) {
        r.return = t.return, W = r;
        break;
      }
      W = t.return;
    }
  }
  function Nv(e10) {
    for (; W !== null; ) {
      var t = W;
      if (t === e10) {
        W = null;
        break;
      }
      var r = t.sibling;
      if (r !== null) {
        r.return = t.return, W = r;
        break;
      }
      W = t.return;
    }
  }
  function Lv(e10) {
    for (; W !== null; ) {
      var t = W;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var r = t.return;
            try {
              Tu(4, t);
            } catch (s) {
              Ue(t, r, s);
            }
            break;
          case 1:
            var n = t.stateNode;
            if (typeof n.componentDidMount == "function") {
              var i = t.return;
              try {
                n.componentDidMount();
              } catch (s) {
                Ue(t, i, s);
              }
            }
            var a = t.return;
            try {
              Zf(t);
            } catch (s) {
              Ue(t, a, s);
            }
            break;
          case 5:
            var o = t.return;
            try {
              Zf(t);
            } catch (s) {
              Ue(t, o, s);
            }
        }
      } catch (s) {
        Ue(t, t.return, s);
      }
      if (t === e10) {
        W = null;
        break;
      }
      var l = t.sibling;
      if (l !== null) {
        l.return = t.return, W = l;
        break;
      }
      W = t.return;
    }
  }
  var eE = Math.ceil, bu = mn.ReactCurrentDispatcher, Oh = mn.ReactCurrentOwner, dr = mn.ReactCurrentBatchConfig, ve = 0, it = null, Xe = null, ht = 0, Qt = 0, Ea = Jn(0), rt = 0, ul = null, Ti = 0, Fu = 0, Ih = 0, Wo = null, Vt = null, jh = 0, $a = 1 / 0, on = null, ku = false, th = null, qn = null, Ws = false, Un = null, Eu = 0, Yo = 0, rh = null, Js = -1, eu = 0;
  function $t() {
    return (ve & 6) !== 0 ? qe() : Js !== -1 ? Js : Js = qe();
  }
  function Gn(e10) {
    return (e10.mode & 1) === 0 ? 1 : (ve & 2) !== 0 && ht !== 0 ? ht & -ht : z6.transition !== null ? (eu === 0 && (eu = n1()), eu) : (e10 = ke, e10 !== 0 || (e10 = window.event, e10 = e10 === void 0 ? 16 : c1(e10.type)), e10);
  }
  function Pr(e10, t, r, n) {
    if (50 < Yo) throw Yo = 0, rh = null, Error(O(185));
    cl(e10, r, n), ((ve & 2) === 0 || e10 !== it) && (e10 === it && ((ve & 2) === 0 && (Fu |= r), rt === 4 && In(e10, ht)), Gt(e10, n), r === 1 && ve === 0 && (t.mode & 1) === 0 && ($a = qe() + 500, Pu && ei()));
  }
  function Gt(e10, t) {
    var r = e10.callbackNode;
    Ik(e10, t);
    var n = ou(e10, e10 === it ? ht : 0);
    if (n === 0) r !== null && zg(r), e10.callbackNode = null, e10.callbackPriority = 0;
    else if (t = n & -n, e10.callbackPriority !== t) {
      if (r != null && zg(r), t === 1) e10.tag === 0 ? $6(Mv.bind(null, e10)) : L1(Mv.bind(null, e10)), _6(function() {
        (ve & 6) === 0 && ei();
      }), r = null;
      else {
        switch (i1(n)) {
          case 1:
            r = fh;
            break;
          case 4:
            r = t1;
            break;
          case 16:
            r = au;
            break;
          case 536870912:
            r = r1;
            break;
          default:
            r = au;
        }
        r = Dy(r, xy.bind(null, e10));
      }
      e10.callbackPriority = t, e10.callbackNode = r;
    }
  }
  function xy(e10, t) {
    if (Js = -1, eu = 0, (ve & 6) !== 0) throw Error(O(327));
    var r = e10.callbackNode;
    if (La() && e10.callbackNode !== r) return null;
    var n = ou(e10, e10 === it ? ht : 0);
    if (n === 0) return null;
    if ((n & 30) !== 0 || (n & e10.expiredLanes) !== 0 || t) t = Ru(e10, n);
    else {
      t = n;
      var i = ve;
      ve |= 2;
      var a = ky();
      (it !== e10 || ht !== t) && (on = null, $a = qe() + 500, Li(e10, t));
      do
        try {
          nE();
          break;
        } catch (l) {
          by(e10, l);
        }
      while (true);
      Sh(), bu.current = a, ve = i, Xe !== null ? t = 0 : (it = null, ht = 0, t = rt);
    }
    if (t !== 0) {
      if (t === 2 && (i = Lf(e10), i !== 0 && (n = i, t = nh(e10, i))), t === 1) throw r = ul, Li(e10, 0), In(e10, n), Gt(e10, qe()), r;
      if (t === 6) In(e10, n);
      else {
        if (i = e10.current.alternate, (n & 30) === 0 && !tE(i) && (t = Ru(e10, n), t === 2 && (a = Lf(e10), a !== 0 && (n = a, t = nh(e10, a))), t === 1)) throw r = ul, Li(e10, 0), In(e10, n), Gt(e10, qe()), r;
        switch (e10.finishedWork = i, e10.finishedLanes = n, t) {
          case 0:
          case 1:
            throw Error(O(345));
          case 2:
            Si(e10, Vt, on);
            break;
          case 3:
            if (In(e10, n), (n & 130023424) === n && (t = jh + 500 - qe(), 10 < t)) {
              if (ou(e10, 0) !== 0) break;
              if (i = e10.suspendedLanes, (i & n) !== n) {
                $t(), e10.pingedLanes |= e10.suspendedLanes & i;
                break;
              }
              e10.timeoutHandle = zf(Si.bind(null, e10, Vt, on), t);
              break;
            }
            Si(e10, Vt, on);
            break;
          case 4:
            if (In(e10, n), (n & 4194240) === n) break;
            for (t = e10.eventTimes, i = -1; 0 < n; ) {
              var o = 31 - Mr(n);
              a = 1 << o, o = t[o], o > i && (i = o), n &= ~a;
            }
            if (n = i, n = qe() - n, n = (120 > n ? 120 : 480 > n ? 480 : 1080 > n ? 1080 : 1920 > n ? 1920 : 3e3 > n ? 3e3 : 4320 > n ? 4320 : 1960 * eE(n / 1960)) - n, 10 < n) {
              e10.timeoutHandle = zf(Si.bind(null, e10, Vt, on), n);
              break;
            }
            Si(e10, Vt, on);
            break;
          case 5:
            Si(e10, Vt, on);
            break;
          default:
            throw Error(O(329));
        }
      }
    }
    return Gt(e10, qe()), e10.callbackNode === r ? xy.bind(null, e10) : null;
  }
  function nh(e10, t) {
    var r = Wo;
    return e10.current.memoizedState.isDehydrated && (Li(e10, t).flags |= 256), e10 = Ru(e10, t), e10 !== 2 && (t = Vt, Vt = r, t !== null && ih(t)), e10;
  }
  function ih(e10) {
    Vt === null ? Vt = e10 : Vt.push.apply(Vt, e10);
  }
  function tE(e10) {
    for (var t = e10; ; ) {
      if (t.flags & 16384) {
        var r = t.updateQueue;
        if (r !== null && (r = r.stores, r !== null)) for (var n = 0; n < r.length; n++) {
          var i = r[n], a = i.getSnapshot;
          i = i.value;
          try {
            if (!_r(a(), i)) return false;
          } catch {
            return false;
          }
        }
      }
      if (r = t.child, t.subtreeFlags & 16384 && r !== null) r.return = t, t = r;
      else {
        if (t === e10) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e10) return true;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return true;
  }
  function In(e10, t) {
    for (t &= ~Ih, t &= ~Fu, e10.suspendedLanes |= t, e10.pingedLanes &= ~t, e10 = e10.expirationTimes; 0 < t; ) {
      var r = 31 - Mr(t), n = 1 << r;
      e10[r] = -1, t &= ~n;
    }
  }
  function Mv(e10) {
    if ((ve & 6) !== 0) throw Error(O(327));
    La();
    var t = ou(e10, 0);
    if ((t & 1) === 0) return Gt(e10, qe()), null;
    var r = Ru(e10, t);
    if (e10.tag !== 0 && r === 2) {
      var n = Lf(e10);
      n !== 0 && (t = n, r = nh(e10, n));
    }
    if (r === 1) throw r = ul, Li(e10, 0), In(e10, t), Gt(e10, qe()), r;
    if (r === 6) throw Error(O(345));
    return e10.finishedWork = e10.current.alternate, e10.finishedLanes = t, Si(e10, Vt, on), Gt(e10, qe()), null;
  }
  function Uh(e10, t) {
    var r = ve;
    ve |= 1;
    try {
      return e10(t);
    } finally {
      ve = r, ve === 0 && ($a = qe() + 500, Pu && ei());
    }
  }
  function Fi(e10) {
    Un !== null && Un.tag === 0 && (ve & 6) === 0 && La();
    var t = ve;
    ve |= 1;
    var r = dr.transition, n = ke;
    try {
      if (dr.transition = null, ke = 1, e10) return e10();
    } finally {
      ke = n, dr.transition = r, ve = t, (ve & 6) === 0 && ei();
    }
  }
  function Hh() {
    Qt = Ea.current, Me(Ea);
  }
  function Li(e10, t) {
    e10.finishedWork = null, e10.finishedLanes = 0;
    var r = e10.timeoutHandle;
    if (r !== -1 && (e10.timeoutHandle = -1, P6(r)), Xe !== null) for (r = Xe.return; r !== null; ) {
      var n = r;
      switch (kh(n), n.tag) {
        case 1:
          n = n.type.childContextTypes, n != null && du();
          break;
        case 3:
          Ta(), Me(Yt), Me(Rt), Ph();
          break;
        case 5:
          Mh(n);
          break;
        case 4:
          Ta();
          break;
        case 13:
          Me(Oe);
          break;
        case 19:
          Me(Oe);
          break;
        case 10:
          Ch(n.type._context);
          break;
        case 22:
        case 23:
          Hh();
      }
      r = r.return;
    }
    if (it = e10, Xe = e10 = Kn(e10.current, null), ht = Qt = t, rt = 0, ul = null, Ih = Fu = Ti = 0, Vt = Wo = null, Di !== null) {
      for (t = 0; t < Di.length; t++) if (r = Di[t], n = r.interleaved, n !== null) {
        r.interleaved = null;
        var i = n.next, a = r.pending;
        if (a !== null) {
          var o = a.next;
          a.next = i, n.next = o;
        }
        r.pending = n;
      }
      Di = null;
    }
    return e10;
  }
  function by(e10, t) {
    do {
      var r = Xe;
      try {
        if (Sh(), Xs.current = xu, wu) {
          for (var n = Ie.memoizedState; n !== null; ) {
            var i = n.queue;
            i !== null && (i.pending = null), n = n.next;
          }
          wu = false;
        }
        if (Ai = 0, nt = tt = Ie = null, Bo = false, ol = 0, Oh.current = null, r === null || r.return === null) {
          rt = 1, ul = t, Xe = null;
          break;
        }
        e: {
          var a = e10, o = r.return, l = r, s = t;
          if (t = ht, l.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var u = s, c = l, d = c.tag;
            if ((c.mode & 1) === 0 && (d === 0 || d === 11 || d === 15)) {
              var f = c.alternate;
              f ? (c.updateQueue = f.updateQueue, c.memoizedState = f.memoizedState, c.lanes = f.lanes) : (c.updateQueue = null, c.memoizedState = null);
            }
            var p = vv(o);
            if (p !== null) {
              p.flags &= -257, yv(p, o, l, a, t), p.mode & 1 && gv(a, u, t), t = p, s = u;
              var v = t.updateQueue;
              if (v === null) {
                var y = /* @__PURE__ */ new Set();
                y.add(s), t.updateQueue = y;
              } else v.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                gv(a, u, t), Bh();
                break e;
              }
              s = Error(O(426));
            }
          } else if (Fe && l.mode & 1) {
            var g = vv(o);
            if (g !== null) {
              (g.flags & 65536) === 0 && (g.flags |= 256), yv(g, o, l, a, t), Eh(Fa(s, l));
              break e;
            }
          }
          a = s = Fa(s, l), rt !== 4 && (rt = 2), Wo === null ? Wo = [a] : Wo.push(a), a = o;
          do {
            switch (a.tag) {
              case 3:
                a.flags |= 65536, t &= -t, a.lanes |= t;
                var m = iy(a, s, t);
                cv(a, m);
                break e;
              case 1:
                l = s;
                var h = a.type, w = a.stateNode;
                if ((a.flags & 128) === 0 && (typeof h.getDerivedStateFromError == "function" || w !== null && typeof w.componentDidCatch == "function" && (qn === null || !qn.has(w)))) {
                  a.flags |= 65536, t &= -t, a.lanes |= t;
                  var b = ay(a, l, t);
                  cv(a, b);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        Ry(r);
      } catch (k) {
        t = k, Xe === r && r !== null && (Xe = r = r.return);
        continue;
      }
      break;
    } while (true);
  }
  function ky() {
    var e10 = bu.current;
    return bu.current = xu, e10 === null ? xu : e10;
  }
  function Bh() {
    (rt === 0 || rt === 3 || rt === 2) && (rt = 4), it === null || (Ti & 268435455) === 0 && (Fu & 268435455) === 0 || In(it, ht);
  }
  function Ru(e10, t) {
    var r = ve;
    ve |= 2;
    var n = ky();
    (it !== e10 || ht !== t) && (on = null, Li(e10, t));
    do
      try {
        rE();
        break;
      } catch (i) {
        by(e10, i);
      }
    while (true);
    if (Sh(), ve = r, bu.current = n, Xe !== null) throw Error(O(261));
    return it = null, ht = 0, rt;
  }
  function rE() {
    for (; Xe !== null; ) Ey(Xe);
  }
  function nE() {
    for (; Xe !== null && !Mk(); ) Ey(Xe);
  }
  function Ey(e10) {
    var t = Cy(e10.alternate, e10, Qt);
    e10.memoizedProps = e10.pendingProps, t === null ? Ry(e10) : Xe = t, Oh.current = null;
  }
  function Ry(e10) {
    var t = e10;
    do {
      var r = t.alternate;
      if (e10 = t.return, (t.flags & 32768) === 0) {
        if (r = K6(r, t, Qt), r !== null) {
          Xe = r;
          return;
        }
      } else {
        if (r = X6(r, t), r !== null) {
          r.flags &= 32767, Xe = r;
          return;
        }
        if (e10 !== null) e10.flags |= 32768, e10.subtreeFlags = 0, e10.deletions = null;
        else {
          rt = 6, Xe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Xe = t;
        return;
      }
      Xe = t = e10;
    } while (t !== null);
    rt === 0 && (rt = 5);
  }
  function Si(e10, t, r) {
    var n = ke, i = dr.transition;
    try {
      dr.transition = null, ke = 1, iE(e10, t, r, n);
    } finally {
      dr.transition = i, ke = n;
    }
    return null;
  }
  function iE(e10, t, r, n) {
    do
      La();
    while (Un !== null);
    if ((ve & 6) !== 0) throw Error(O(327));
    r = e10.finishedWork;
    var i = e10.finishedLanes;
    if (r === null) return null;
    if (e10.finishedWork = null, e10.finishedLanes = 0, r === e10.current) throw Error(O(177));
    e10.callbackNode = null, e10.callbackPriority = 0;
    var a = r.lanes | r.childLanes;
    if (jk(e10, a), e10 === it && (Xe = it = null, ht = 0), (r.subtreeFlags & 2064) === 0 && (r.flags & 2064) === 0 || Ws || (Ws = true, Dy(au, function() {
      return La(), null;
    })), a = (r.flags & 15990) !== 0, (r.subtreeFlags & 15990) !== 0 || a) {
      a = dr.transition, dr.transition = null;
      var o = ke;
      ke = 1;
      var l = ve;
      ve |= 4, Oh.current = null, Z6(e10, r), yy(r, e10), C6(Ff), lu = !!Tf, Ff = Tf = null, e10.current = r, J6(r, e10, i), Pk(), ve = l, ke = o, dr.transition = a;
    } else e10.current = r;
    if (Ws && (Ws = false, Un = e10, Eu = i), a = e10.pendingLanes, a === 0 && (qn = null), Tk(r.stateNode, n), Gt(e10, qe()), t !== null) for (n = e10.onRecoverableError, r = 0; r < t.length; r++) i = t[r], n(i.value, { componentStack: i.stack, digest: i.digest });
    if (ku) throw ku = false, e10 = th, th = null, e10;
    return (Eu & 1) !== 0 && e10.tag !== 0 && La(), a = e10.pendingLanes, (a & 1) !== 0 ? e10 === rh ? Yo++ : (Yo = 0, rh = e10) : Yo = 0, ei(), null;
  }
  function La() {
    if (Un !== null) {
      var e10 = i1(Eu), t = dr.transition, r = ke;
      try {
        if (dr.transition = null, ke = 16 > e10 ? 16 : e10, Un === null) var n = false;
        else {
          if (e10 = Un, Un = null, Eu = 0, (ve & 6) !== 0) throw Error(O(331));
          var i = ve;
          for (ve |= 4, W = e10.current; W !== null; ) {
            var a = W, o = a.child;
            if ((W.flags & 16) !== 0) {
              var l = a.deletions;
              if (l !== null) {
                for (var s = 0; s < l.length; s++) {
                  var u = l[s];
                  for (W = u; W !== null; ) {
                    var c = W;
                    switch (c.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Vo(8, c, a);
                    }
                    var d = c.child;
                    if (d !== null) d.return = c, W = d;
                    else for (; W !== null; ) {
                      c = W;
                      var f = c.sibling, p = c.return;
                      if (my(c), c === u) {
                        W = null;
                        break;
                      }
                      if (f !== null) {
                        f.return = p, W = f;
                        break;
                      }
                      W = p;
                    }
                  }
                }
                var v = a.alternate;
                if (v !== null) {
                  var y = v.child;
                  if (y !== null) {
                    v.child = null;
                    do {
                      var g = y.sibling;
                      y.sibling = null, y = g;
                    } while (y !== null);
                  }
                }
                W = a;
              }
            }
            if ((a.subtreeFlags & 2064) !== 0 && o !== null) o.return = a, W = o;
            else e: for (; W !== null; ) {
              if (a = W, (a.flags & 2048) !== 0) switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  Vo(9, a, a.return);
              }
              var m = a.sibling;
              if (m !== null) {
                m.return = a.return, W = m;
                break e;
              }
              W = a.return;
            }
          }
          var h = e10.current;
          for (W = h; W !== null; ) {
            o = W;
            var w = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && w !== null) w.return = o, W = w;
            else e: for (o = h; W !== null; ) {
              if (l = W, (l.flags & 2048) !== 0) try {
                switch (l.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Tu(9, l);
                }
              } catch (k) {
                Ue(l, l.return, k);
              }
              if (l === o) {
                W = null;
                break e;
              }
              var b = l.sibling;
              if (b !== null) {
                b.return = l.return, W = b;
                break e;
              }
              W = l.return;
            }
          }
          if (ve = i, ei(), Vr && typeof Vr.onPostCommitFiberRoot == "function") try {
            Vr.onPostCommitFiberRoot(Cu, e10);
          } catch {
          }
          n = true;
        }
        return n;
      } finally {
        ke = r, dr.transition = t;
      }
    }
    return false;
  }
  function Pv(e10, t, r) {
    t = Fa(r, t), t = iy(e10, t, 1), e10 = Yn(e10, t, 1), t = $t(), e10 !== null && (cl(e10, 1, t), Gt(e10, t));
  }
  function Ue(e10, t, r) {
    if (e10.tag === 3) Pv(e10, e10, r);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Pv(t, e10, r);
        break;
      } else if (t.tag === 1) {
        var n = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (qn === null || !qn.has(n))) {
          e10 = Fa(r, e10), e10 = ay(t, e10, 1), t = Yn(t, e10, 1), e10 = $t(), t !== null && (cl(t, 1, e10), Gt(t, e10));
          break;
        }
      }
      t = t.return;
    }
  }
  function aE(e10, t, r) {
    var n = e10.pingCache;
    n !== null && n.delete(t), t = $t(), e10.pingedLanes |= e10.suspendedLanes & r, it === e10 && (ht & r) === r && (rt === 4 || rt === 3 && (ht & 130023424) === ht && 500 > qe() - jh ? Li(e10, 0) : Ih |= r), Gt(e10, t);
  }
  function Sy(e10, t) {
    t === 0 && ((e10.mode & 1) === 0 ? t = 1 : (t = Ps, Ps <<= 1, (Ps & 130023424) === 0 && (Ps = 4194304)));
    var r = $t();
    e10 = hn(e10, t), e10 !== null && (cl(e10, t, r), Gt(e10, r));
  }
  function oE(e10) {
    var t = e10.memoizedState, r = 0;
    t !== null && (r = t.retryLane), Sy(e10, r);
  }
  function lE(e10, t) {
    var r = 0;
    switch (e10.tag) {
      case 13:
        var n = e10.stateNode, i = e10.memoizedState;
        i !== null && (r = i.retryLane);
        break;
      case 19:
        n = e10.stateNode;
        break;
      default:
        throw Error(O(314));
    }
    n !== null && n.delete(t), Sy(e10, r);
  }
  var Cy;
  Cy = function(e10, t, r) {
    if (e10 !== null) if (e10.memoizedProps !== t.pendingProps || Yt.current) Wt = true;
    else {
      if ((e10.lanes & r) === 0 && (t.flags & 128) === 0) return Wt = false, G6(e10, t, r);
      Wt = (e10.flags & 131072) !== 0;
    }
    else Wt = false, Fe && (t.flags & 1048576) !== 0 && M1(t, pu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var n = t.type;
        Zs(e10, t), e10 = t.pendingProps;
        var i = Pa(t, Rt.current);
        Na(t, r), i = Ah(null, t, n, e10, i, r);
        var a = Th();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, qt(n) ? (a = true, fu(t)) : a = false, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Nh(t), i.updater = Au, t.stateNode = i, i._reactInternals = t, Vf(t, n, e10, r), t = qf(null, t, n, true, a, r)) : (t.tag = 0, Fe && a && bh(t), Ft(null, t, i, r), t = t.child), t;
      case 16:
        n = t.elementType;
        e: {
          switch (Zs(e10, t), e10 = t.pendingProps, i = n._init, n = i(n._payload), t.type = n, i = t.tag = uE(n), e10 = Dr(n, e10), i) {
            case 0:
              t = Yf(null, t, n, e10, r);
              break e;
            case 1:
              t = bv(null, t, n, e10, r);
              break e;
            case 11:
              t = wv(null, t, n, e10, r);
              break e;
            case 14:
              t = xv(null, t, n, Dr(n.type, e10), r);
              break e;
          }
          throw Error(O(306, n, ""));
        }
        return t;
      case 0:
        return n = t.type, i = t.pendingProps, i = t.elementType === n ? i : Dr(n, i), Yf(e10, t, n, i, r);
      case 1:
        return n = t.type, i = t.pendingProps, i = t.elementType === n ? i : Dr(n, i), bv(e10, t, n, i, r);
      case 3:
        e: {
          if (uy(t), e10 === null) throw Error(O(387));
          n = t.pendingProps, a = t.memoizedState, i = a.element, $1(e10, t), vu(t, n, null, r);
          var o = t.memoizedState;
          if (n = o.element, a.isDehydrated) if (a = { element: n, isDehydrated: false, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
            i = Fa(Error(O(423)), t), t = kv(e10, t, n, r, i);
            break e;
          } else if (n !== i) {
            i = Fa(Error(O(424)), t), t = kv(e10, t, n, r, i);
            break e;
          } else for (Zt = Wn(t.stateNode.containerInfo.firstChild), Jt = t, Fe = true, Lr = null, r = T1(t, null, n, r), t.child = r; r; ) r.flags = r.flags & -3 | 4096, r = r.sibling;
          else {
            if (_a(), n === i) {
              t = pn(e10, t, r);
              break e;
            }
            Ft(e10, t, n, r);
          }
          t = t.child;
        }
        return t;
      case 5:
        return z1(t), e10 === null && Uf(t), n = t.type, i = t.pendingProps, a = e10 !== null ? e10.memoizedProps : null, o = i.children, $f(n, i) ? o = null : a !== null && $f(n, a) && (t.flags |= 32), sy(e10, t), Ft(e10, t, o, r), t.child;
      case 6:
        return e10 === null && Uf(t), null;
      case 13:
        return cy(e10, t, r);
      case 4:
        return Lh(t, t.stateNode.containerInfo), n = t.pendingProps, e10 === null ? t.child = Aa(t, null, n, r) : Ft(e10, t, n, r), t.child;
      case 11:
        return n = t.type, i = t.pendingProps, i = t.elementType === n ? i : Dr(n, i), wv(e10, t, n, i, r);
      case 7:
        return Ft(e10, t, t.pendingProps, r), t.child;
      case 8:
        return Ft(e10, t, t.pendingProps.children, r), t.child;
      case 12:
        return Ft(e10, t, t.pendingProps.children, r), t.child;
      case 10:
        e: {
          if (n = t.type._context, i = t.pendingProps, a = t.memoizedProps, o = i.value, Ne(mu, n._currentValue), n._currentValue = o, a !== null) if (_r(a.value, o)) {
            if (a.children === i.children && !Yt.current) {
              t = pn(e10, t, r);
              break e;
            }
          } else for (a = t.child, a !== null && (a.return = t); a !== null; ) {
            var l = a.dependencies;
            if (l !== null) {
              o = a.child;
              for (var s = l.firstContext; s !== null; ) {
                if (s.context === n) {
                  if (a.tag === 1) {
                    s = cn(-1, r & -r), s.tag = 2;
                    var u = a.updateQueue;
                    if (u !== null) {
                      u = u.shared;
                      var c = u.pending;
                      c === null ? s.next = s : (s.next = c.next, c.next = s), u.pending = s;
                    }
                  }
                  a.lanes |= r, s = a.alternate, s !== null && (s.lanes |= r), Hf(a.return, r, t), l.lanes |= r;
                  break;
                }
                s = s.next;
              }
            } else if (a.tag === 10) o = a.type === t.type ? null : a.child;
            else if (a.tag === 18) {
              if (o = a.return, o === null) throw Error(O(341));
              o.lanes |= r, l = o.alternate, l !== null && (l.lanes |= r), Hf(o, r, t), o = a.sibling;
            } else o = a.child;
            if (o !== null) o.return = a;
            else for (o = a; o !== null; ) {
              if (o === t) {
                o = null;
                break;
              }
              if (a = o.sibling, a !== null) {
                a.return = o.return, o = a;
                break;
              }
              o = o.return;
            }
            a = o;
          }
          Ft(e10, t, i.children, r), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, n = t.pendingProps.children, Na(t, r), i = fr(i), n = n(i), t.flags |= 1, Ft(e10, t, n, r), t.child;
      case 14:
        return n = t.type, i = Dr(n, t.pendingProps), i = Dr(n.type, i), xv(e10, t, n, i, r);
      case 15:
        return oy(e10, t, t.type, t.pendingProps, r);
      case 17:
        return n = t.type, i = t.pendingProps, i = t.elementType === n ? i : Dr(n, i), Zs(e10, t), t.tag = 1, qt(n) ? (e10 = true, fu(t)) : e10 = false, Na(t, r), ny(t, n, i), Vf(t, n, i, r), qf(null, t, n, true, e10, r);
      case 19:
        return dy(e10, t, r);
      case 22:
        return ly(e10, t, r);
    }
    throw Error(O(156, t.tag));
  };
  function Dy(e10, t) {
    return e1(e10, t);
  }
  function sE(e10, t, r, n) {
    this.tag = e10, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function cr(e10, t, r, n) {
    return new sE(e10, t, r, n);
  }
  function Vh(e10) {
    return e10 = e10.prototype, !(!e10 || !e10.isReactComponent);
  }
  function uE(e10) {
    if (typeof e10 == "function") return Vh(e10) ? 1 : 0;
    if (e10 != null) {
      if (e10 = e10.$$typeof, e10 === uh) return 11;
      if (e10 === ch) return 14;
    }
    return 2;
  }
  function Kn(e10, t) {
    var r = e10.alternate;
    return r === null ? (r = cr(e10.tag, t, e10.key, e10.mode), r.elementType = e10.elementType, r.type = e10.type, r.stateNode = e10.stateNode, r.alternate = e10, e10.alternate = r) : (r.pendingProps = t, r.type = e10.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e10.flags & 14680064, r.childLanes = e10.childLanes, r.lanes = e10.lanes, r.child = e10.child, r.memoizedProps = e10.memoizedProps, r.memoizedState = e10.memoizedState, r.updateQueue = e10.updateQueue, t = e10.dependencies, r.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, r.sibling = e10.sibling, r.index = e10.index, r.ref = e10.ref, r;
  }
  function tu(e10, t, r, n, i, a) {
    var o = 2;
    if (n = e10, typeof e10 == "function") Vh(e10) && (o = 1);
    else if (typeof e10 == "string") o = 5;
    else e: switch (e10) {
      case ha:
        return Mi(r.children, i, a, t);
      case sh:
        o = 8, i |= 8;
        break;
      case pf:
        return e10 = cr(12, r, t, i | 2), e10.elementType = pf, e10.lanes = a, e10;
      case mf:
        return e10 = cr(13, r, t, i), e10.elementType = mf, e10.lanes = a, e10;
      case gf:
        return e10 = cr(19, r, t, i), e10.elementType = gf, e10.lanes = a, e10;
      case zv:
        return $u(r, i, a, t);
      default:
        if (typeof e10 == "object" && e10 !== null) switch (e10.$$typeof) {
          case Fv:
            o = 10;
            break e;
          case $v:
            o = 9;
            break e;
          case uh:
            o = 11;
            break e;
          case ch:
            o = 14;
            break e;
          case $n:
            o = 16, n = null;
            break e;
        }
        throw Error(O(130, e10 == null ? e10 : typeof e10, ""));
    }
    return t = cr(o, r, t, i), t.elementType = e10, t.type = n, t.lanes = a, t;
  }
  function Mi(e10, t, r, n) {
    return e10 = cr(7, e10, n, t), e10.lanes = r, e10;
  }
  function $u(e10, t, r, n) {
    return e10 = cr(22, e10, n, t), e10.elementType = zv, e10.lanes = r, e10.stateNode = { isHidden: false }, e10;
  }
  function df(e10, t, r) {
    return e10 = cr(6, e10, null, t), e10.lanes = r, e10;
  }
  function ff(e10, t, r) {
    return t = cr(4, e10.children !== null ? e10.children : [], e10.key, t), t.lanes = r, t.stateNode = { containerInfo: e10.containerInfo, pendingChildren: null, implementation: e10.implementation }, t;
  }
  function cE(e10, t, r, n, i) {
    this.tag = t, this.containerInfo = e10, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gd(0), this.expirationTimes = Gd(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gd(0), this.identifierPrefix = n, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function Wh(e10, t, r, n, i, a, o, l, s) {
    return e10 = new cE(e10, t, r, l, s), t === 1 ? (t = 1, a === true && (t |= 8)) : t = 0, a = cr(3, null, null, t), e10.current = a, a.stateNode = e10, a.memoizedState = { element: n, isDehydrated: r, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Nh(a), e10;
  }
  function dE(e10, t, r) {
    var n = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: fa, key: n == null ? null : "" + n, children: e10, containerInfo: t, implementation: r };
  }
  function Ny(e10) {
    if (!e10) return Qn;
    e10 = e10._reactInternals;
    e: {
      if (zi(e10) !== e10 || e10.tag !== 1) throw Error(O(170));
      var t = e10;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (qt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(O(171));
    }
    if (e10.tag === 1) {
      var r = e10.type;
      if (qt(r)) return N1(e10, r, t);
    }
    return t;
  }
  function Ly(e10, t, r, n, i, a, o, l, s) {
    return e10 = Wh(r, n, true, e10, i, a, o, l, s), e10.context = Ny(null), r = e10.current, n = $t(), i = Gn(r), a = cn(n, i), a.callback = t ?? null, Yn(r, a, i), e10.current.lanes = i, cl(e10, i, n), Gt(e10, n), e10;
  }
  function zu(e10, t, r, n) {
    var i = t.current, a = $t(), o = Gn(i);
    return r = Ny(r), t.context === null ? t.context = r : t.pendingContext = r, t = cn(a, o), t.payload = { element: e10 }, n = n === void 0 ? null : n, n !== null && (t.callback = n), e10 = Yn(i, t, o), e10 !== null && (Pr(e10, i, o, a), Ks(e10, i, o)), o;
  }
  function Su(e10) {
    if (e10 = e10.current, !e10.child) return null;
    switch (e10.child.tag) {
      case 5:
        return e10.child.stateNode;
      default:
        return e10.child.stateNode;
    }
  }
  function _v(e10, t) {
    if (e10 = e10.memoizedState, e10 !== null && e10.dehydrated !== null) {
      var r = e10.retryLane;
      e10.retryLane = r !== 0 && r < t ? r : t;
    }
  }
  function Yh(e10, t) {
    _v(e10, t), (e10 = e10.alternate) && _v(e10, t);
  }
  function fE() {
    return null;
  }
  var My = typeof reportError == "function" ? reportError : function(e10) {
    console.error(e10);
  };
  function qh(e10) {
    this._internalRoot = e10;
  }
  Ou.prototype.render = qh.prototype.render = function(e10) {
    var t = this._internalRoot;
    if (t === null) throw Error(O(409));
    zu(e10, t, null, null);
  };
  Ou.prototype.unmount = qh.prototype.unmount = function() {
    var e10 = this._internalRoot;
    if (e10 !== null) {
      this._internalRoot = null;
      var t = e10.containerInfo;
      Fi(function() {
        zu(null, e10, null, null);
      }), t[fn] = null;
    }
  };
  function Ou(e10) {
    this._internalRoot = e10;
  }
  Ou.prototype.unstable_scheduleHydration = function(e10) {
    if (e10) {
      var t = l1();
      e10 = { blockedOn: null, target: e10, priority: t };
      for (var r = 0; r < On.length && t !== 0 && t < On[r].priority; r++) ;
      On.splice(r, 0, e10), r === 0 && u1(e10);
    }
  };
  function Gh(e10) {
    return !(!e10 || e10.nodeType !== 1 && e10.nodeType !== 9 && e10.nodeType !== 11);
  }
  function Iu(e10) {
    return !(!e10 || e10.nodeType !== 1 && e10.nodeType !== 9 && e10.nodeType !== 11 && (e10.nodeType !== 8 || e10.nodeValue !== " react-mount-point-unstable "));
  }
  function Av() {
  }
  function hE(e10, t, r, n, i) {
    if (i) {
      if (typeof n == "function") {
        var a = n;
        n = function() {
          var u = Su(o);
          a.call(u);
        };
      }
      var o = Ly(t, n, e10, 0, null, false, false, "", Av);
      return e10._reactRootContainer = o, e10[fn] = o.current, tl(e10.nodeType === 8 ? e10.parentNode : e10), Fi(), o;
    }
    for (; i = e10.lastChild; ) e10.removeChild(i);
    if (typeof n == "function") {
      var l = n;
      n = function() {
        var u = Su(s);
        l.call(u);
      };
    }
    var s = Wh(e10, 0, false, null, null, false, false, "", Av);
    return e10._reactRootContainer = s, e10[fn] = s.current, tl(e10.nodeType === 8 ? e10.parentNode : e10), Fi(function() {
      zu(t, s, r, n);
    }), s;
  }
  function ju(e10, t, r, n, i) {
    var a = r._reactRootContainer;
    if (a) {
      var o = a;
      if (typeof i == "function") {
        var l = i;
        i = function() {
          var s = Su(o);
          l.call(s);
        };
      }
      zu(t, o, e10, i);
    } else o = hE(r, t, e10, i, n);
    return Su(o);
  }
  a1 = function(e10) {
    switch (e10.tag) {
      case 3:
        var t = e10.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var r = $o(t.pendingLanes);
          r !== 0 && (hh(t, r | 1), Gt(t, qe()), (ve & 6) === 0 && ($a = qe() + 500, ei()));
        }
        break;
      case 13:
        Fi(function() {
          var n = hn(e10, 1);
          if (n !== null) {
            var i = $t();
            Pr(n, e10, 1, i);
          }
        }), Yh(e10, 1);
    }
  };
  ph = function(e10) {
    if (e10.tag === 13) {
      var t = hn(e10, 134217728);
      if (t !== null) {
        var r = $t();
        Pr(t, e10, 134217728, r);
      }
      Yh(e10, 134217728);
    }
  };
  o1 = function(e10) {
    if (e10.tag === 13) {
      var t = Gn(e10), r = hn(e10, t);
      if (r !== null) {
        var n = $t();
        Pr(r, e10, t, n);
      }
      Yh(e10, t);
    }
  };
  l1 = function() {
    return ke;
  };
  s1 = function(e10, t) {
    var r = ke;
    try {
      return ke = e10, t();
    } finally {
      ke = r;
    }
  };
  Cf = function(e10, t, r) {
    switch (t) {
      case "input":
        if (wf(e10, r), t = r.name, r.type === "radio" && t != null) {
          for (r = e10; r.parentNode; ) r = r.parentNode;
          for (r = r.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < r.length; t++) {
            var n = r[t];
            if (n !== e10 && n.form === e10.form) {
              var i = Mu(n);
              if (!i) throw Error(O(90));
              Iv(n), wf(n, i);
            }
          }
        }
        break;
      case "textarea":
        Uv(e10, r);
        break;
      case "select":
        t = r.value, t != null && Ra(e10, !!r.multiple, t, false);
    }
  };
  Gv = Uh;
  Kv = Fi;
  var pE = { usingClientEntryPoint: false, Events: [fl, va, Mu, Yv, qv, Uh] }, _o = { findFiberByHostInstance: Ci, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, mE = { bundleType: _o.bundleType, version: _o.version, rendererPackageName: _o.rendererPackageName, rendererConfig: _o.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: mn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e10) {
    return e10 = Zv(e10), e10 === null ? null : e10.stateNode;
  }, findFiberByHostInstance: _o.findFiberByHostInstance || fE, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (Ao = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Ao.isDisabled && Ao.supportsFiber)) try {
    Cu = Ao.inject(mE), Vr = Ao;
  } catch {
  }
  var Ao;
  rr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pE;
  rr.createPortal = function(e10, t) {
    var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Gh(t)) throw Error(O(200));
    return dE(e10, t, null, r);
  };
  rr.createRoot = function(e10, t) {
    if (!Gh(e10)) throw Error(O(299));
    var r = false, n = "", i = My;
    return t != null && (t.unstable_strictMode === true && (r = true), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Wh(e10, 1, false, null, null, r, false, n, i), e10[fn] = t.current, tl(e10.nodeType === 8 ? e10.parentNode : e10), new qh(t);
  };
  rr.findDOMNode = function(e10) {
    if (e10 == null) return null;
    if (e10.nodeType === 1) return e10;
    var t = e10._reactInternals;
    if (t === void 0) throw typeof e10.render == "function" ? Error(O(188)) : (e10 = Object.keys(e10).join(","), Error(O(268, e10)));
    return e10 = Zv(t), e10 = e10 === null ? null : e10.stateNode, e10;
  };
  rr.flushSync = function(e10) {
    return Fi(e10);
  };
  rr.hydrate = function(e10, t, r) {
    if (!Iu(t)) throw Error(O(200));
    return ju(null, e10, t, true, r);
  };
  rr.hydrateRoot = function(e10, t, r) {
    if (!Gh(e10)) throw Error(O(405));
    var n = r != null && r.hydratedSources || null, i = false, a = "", o = My;
    if (r != null && (r.unstable_strictMode === true && (i = true), r.identifierPrefix !== void 0 && (a = r.identifierPrefix), r.onRecoverableError !== void 0 && (o = r.onRecoverableError)), t = Ly(t, null, e10, 1, r ?? null, i, false, a, o), e10[fn] = t.current, tl(e10), n) for (e10 = 0; e10 < n.length; e10++) r = n[e10], i = r._getVersion, i = i(r._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [r, i] : t.mutableSourceEagerHydrationData.push(r, i);
    return new Ou(t);
  };
  rr.render = function(e10, t, r) {
    if (!Iu(t)) throw Error(O(200));
    return ju(null, e10, t, false, r);
  };
  rr.unmountComponentAtNode = function(e10) {
    if (!Iu(e10)) throw Error(O(40));
    return e10._reactRootContainer ? (Fi(function() {
      ju(null, null, e10, false, function() {
        e10._reactRootContainer = null, e10[fn] = null;
      });
    }), true) : false;
  };
  rr.unstable_batchedUpdates = Uh;
  rr.unstable_renderSubtreeIntoContainer = function(e10, t, r, n) {
    if (!Iu(r)) throw Error(O(200));
    if (e10 == null || e10._reactInternals === void 0) throw Error(O(38));
    return ju(e10, t, r, false, n);
  };
  rr.version = "18.3.1-next-f1338f8080-20240426";
});
var pl = Rr((UN, Ay) => {
  "use strict";
  function _y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_y);
    } catch (e6) {
      console.error(e6);
    }
  }
  _y(), Ay.exports = Py();
});
var Fy = Rr((Kh) => {
  "use strict";
  var Ty = pl();
  Kh.createRoot = Ty.createRoot, Kh.hydrateRoot = Ty.hydrateRoot;
  var HN;
});
var kx = Rr((Zr) => {
  "use strict";
  Object.defineProperty(Zr, "__esModule", { value: true });
  Zr.parseCookie = xx;
  Zr.parse = xx;
  Zr.stringifyCookie = DS;
  Zr.stringifySetCookie = _c;
  Zr.serialize = _c;
  Zr.parseSetCookie = NS;
  Zr.stringifySetCookie = _c;
  Zr.serialize = _c;
  var yx = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/, wx = /^[\u0021-\u003A\u003C-\u007E]*$/, kS = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i, ES = /^[\u0020-\u003A\u003D-\u007E]*$/, RS = /^-?\d+$/, SS = Object.prototype.toString, CS = (() => {
    let e6 = function() {
    };
    return e6.prototype = /* @__PURE__ */ Object.create(null), e6;
  })();
  function xx(e6, t) {
    let r = new CS(), n = e6.length;
    if (n < 2) return r;
    let i = t?.decode || bx, a = 0;
    do {
      let o = s0(e6, a, n);
      if (o === -1) break;
      let l = l0(e6, a, n);
      if (o > l) {
        a = e6.lastIndexOf(";", o - 1) + 1;
        continue;
      }
      let s = si(e6, a, o);
      r[s] === void 0 && (r[s] = i(si(e6, o + 1, l))), a = l + 1;
    } while (a < n);
    return r;
  }
  function DS(e6, t) {
    let r = t?.encode || encodeURIComponent, n = [];
    for (let i of Object.keys(e6)) {
      let a = e6[i];
      if (a === void 0) continue;
      if (!yx.test(i)) throw new TypeError(`cookie name is invalid: ${i}`);
      let o = r(a);
      if (!wx.test(o)) throw new TypeError(`cookie val is invalid: ${a}`);
      n.push(`${i}=${o}`);
    }
    return n.join("; ");
  }
  function _c(e6, t, r) {
    let n = typeof e6 == "object" ? e6 : { ...r, name: e6, value: String(t) }, a = (typeof t == "object" ? t : r)?.encode || encodeURIComponent;
    if (!yx.test(n.name)) throw new TypeError(`argument name is invalid: ${n.name}`);
    let o = n.value ? a(n.value) : "";
    if (!wx.test(o)) throw new TypeError(`argument val is invalid: ${n.value}`);
    let l = n.name + "=" + o;
    if (n.maxAge !== void 0) {
      if (!Number.isInteger(n.maxAge)) throw new TypeError(`option maxAge is invalid: ${n.maxAge}`);
      l += "; Max-Age=" + n.maxAge;
    }
    if (n.domain) {
      if (!kS.test(n.domain)) throw new TypeError(`option domain is invalid: ${n.domain}`);
      l += "; Domain=" + n.domain;
    }
    if (n.path) {
      if (!ES.test(n.path)) throw new TypeError(`option path is invalid: ${n.path}`);
      l += "; Path=" + n.path;
    }
    if (n.expires) {
      if (!LS(n.expires) || !Number.isFinite(n.expires.valueOf())) throw new TypeError(`option expires is invalid: ${n.expires}`);
      l += "; Expires=" + n.expires.toUTCString();
    }
    if (n.httpOnly && (l += "; HttpOnly"), n.secure && (l += "; Secure"), n.partitioned && (l += "; Partitioned"), n.priority) switch (typeof n.priority == "string" ? n.priority.toLowerCase() : void 0) {
      case "low":
        l += "; Priority=Low";
        break;
      case "medium":
        l += "; Priority=Medium";
        break;
      case "high":
        l += "; Priority=High";
        break;
      default:
        throw new TypeError(`option priority is invalid: ${n.priority}`);
    }
    if (n.sameSite) switch (typeof n.sameSite == "string" ? n.sameSite.toLowerCase() : n.sameSite) {
      case true:
      case "strict":
        l += "; SameSite=Strict";
        break;
      case "lax":
        l += "; SameSite=Lax";
        break;
      case "none":
        l += "; SameSite=None";
        break;
      default:
        throw new TypeError(`option sameSite is invalid: ${n.sameSite}`);
    }
    return l;
  }
  function NS(e6, t) {
    let r = t?.decode || bx, n = e6.length, i = l0(e6, 0, n), a = s0(e6, 0, i), o = a === -1 ? { name: "", value: r(si(e6, 0, i)) } : { name: si(e6, 0, a), value: r(si(e6, a + 1, i)) }, l = i + 1;
    for (; l < n; ) {
      let s = l0(e6, l, n), u = s0(e6, l, s), c = u === -1 ? si(e6, l, s) : si(e6, l, u), d = u === -1 ? void 0 : si(e6, u + 1, s);
      switch (c.toLowerCase()) {
        case "httponly":
          o.httpOnly = true;
          break;
        case "secure":
          o.secure = true;
          break;
        case "partitioned":
          o.partitioned = true;
          break;
        case "domain":
          o.domain = d;
          break;
        case "path":
          o.path = d;
          break;
        case "max-age":
          d && RS.test(d) && (o.maxAge = Number(d));
          break;
        case "expires":
          if (!d) break;
          let f = new Date(d);
          Number.isFinite(f.valueOf()) && (o.expires = f);
          break;
        case "priority":
          if (!d) break;
          let p = d.toLowerCase();
          (p === "low" || p === "medium" || p === "high") && (o.priority = p);
          break;
        case "samesite":
          if (!d) break;
          let v = d.toLowerCase();
          (v === "lax" || v === "strict" || v === "none") && (o.sameSite = v);
          break;
      }
      l = s + 1;
    }
    return o;
  }
  function l0(e6, t, r) {
    let n = e6.indexOf(";", t);
    return n === -1 ? r : n;
  }
  function s0(e6, t, r) {
    let n = e6.indexOf("=", t);
    return n < r ? n : -1;
  }
  function si(e6, t, r) {
    let n = t, i = r;
    do {
      let a = e6.charCodeAt(n);
      if (a !== 32 && a !== 9) break;
    } while (++n < i);
    for (; i > n; ) {
      let a = e6.charCodeAt(i - 1);
      if (a !== 32 && a !== 9) break;
      i--;
    }
    return e6.slice(n, i);
  }
  function bx(e6) {
    if (e6.indexOf("%") === -1) return e6;
    try {
      return decodeURIComponent(e6);
    } catch {
      return e6;
    }
  }
  function LS(e6) {
    return SS.call(e6) === "[object Date]";
  }
});
var Rx = Rr((rL, Il) => {
  "use strict";
  var Ac = { decodeValues: true, map: false, silent: false };
  function u0(e6) {
    return typeof e6 != "string" || e6 in {};
  }
  function c0() {
    return /* @__PURE__ */ Object.create(null);
  }
  function d0(e6) {
    return typeof e6 == "string" && !!e6.trim();
  }
  function f0(e6, t) {
    var r = e6.split(";").filter(d0), n = r.shift(), i = MS(n), a = i.name, o = i.value;
    if (t = t ? Object.assign({}, Ac, t) : Ac, u0(a)) return null;
    try {
      o = t.decodeValues ? decodeURIComponent(o) : o;
    } catch (s) {
      console.error("set-cookie-parser: failed to decode cookie value. Set options.decodeValues=false to disable decoding.", s);
    }
    var l = c0();
    return l.name = a, l.value = o, r.forEach(function(s) {
      var u = s.split("="), c = u.shift().trimLeft().toLowerCase();
      if (!u0(c)) {
        var d = u.join("=");
        if (c === "expires") l.expires = new Date(d);
        else if (c === "max-age") {
          var f = parseInt(d, 10);
          Number.isNaN(f) || (l.maxAge = f);
        } else c === "secure" ? l.secure = true : c === "httponly" ? l.httpOnly = true : c === "samesite" ? l.sameSite = d : c === "partitioned" ? l.partitioned = true : c && (l[c] = d);
      }
    }), l;
  }
  function MS(e6) {
    var t = "", r = "", n = e6.split("=");
    return n.length > 1 ? (t = n.shift(), r = n.join("=")) : r = e6, { name: t, value: r };
  }
  function Ex(e6, t) {
    if (t = t ? Object.assign({}, Ac, t) : Ac, !e6) return t.map ? c0() : [];
    if (e6.headers) if (typeof e6.headers.getSetCookie == "function") e6 = e6.headers.getSetCookie();
    else if (e6.headers["set-cookie"]) e6 = e6.headers["set-cookie"];
    else {
      var r = e6.headers[Object.keys(e6.headers).find(function(i) {
        return i.toLowerCase() === "set-cookie";
      })];
      !r && e6.headers.cookie && !t.silent && console.warn("Warning: set-cookie-parser appears to have been called on a request object. It is designed to parse Set-Cookie headers from responses, not Cookie headers from requests. Set the option {silent: true} to suppress this warning."), e6 = r;
    }
    if (Array.isArray(e6) || (e6 = [e6]), t.map) {
      var n = c0();
      return e6.filter(d0).reduce(function(i, a) {
        var o = f0(a, t);
        return o && !u0(o.name) && (i[o.name] = o), i;
      }, n);
    } else return e6.filter(d0).map(function(i) {
      return f0(i, t);
    }).filter(Boolean);
  }
  function PS(e6) {
    if (Array.isArray(e6)) return e6;
    if (typeof e6 != "string") return [];
    var t = [], r = 0, n, i, a, o, l;
    function s() {
      for (; r < e6.length && /\s/.test(e6.charAt(r)); ) r += 1;
      return r < e6.length;
    }
    function u() {
      return i = e6.charAt(r), i !== "=" && i !== ";" && i !== ",";
    }
    for (; r < e6.length; ) {
      for (n = r, l = false; s(); ) if (i = e6.charAt(r), i === ",") {
        for (a = r, r += 1, s(), o = r; r < e6.length && u(); ) r += 1;
        r < e6.length && e6.charAt(r) === "=" ? (l = true, r = o, t.push(e6.substring(n, a)), n = r) : r = a + 1;
      } else r += 1;
      (!l || r >= e6.length) && t.push(e6.substring(n, e6.length));
    }
    return t;
  }
  Il.exports = Ex;
  Il.exports.parse = Ex;
  Il.exports.parseString = f0;
  Il.exports.splitCookiesString = PS;
});
var fM = j(te());
var hM = j(be());
var pM = j(pl());
var mM = j(Fy());
var c4 = {};
Jm(c4, { Await: () => x2, BrowserRouter: () => ax, Form: () => Lc, HashRouter: () => ox, HydratedRouter: () => u4, IDLE_BLOCKER: () => gn, IDLE_FETCHER: () => Dl, IDLE_NAVIGATION: () => Ba, Link: () => io, Links: () => Z2, MemoryRouter: () => fc, Meta: () => J2, NavLink: () => $l, Navigate: () => w2, NavigationType: () => vp, Outlet: () => hc, PrefetchPageLinks: () => Nc, Route: () => Fl, Router: () => Sn, RouterContextProvider: () => yr, RouterProvider: () => E0, Routes: () => pc, Scripts: () => Jp, ScrollRestoration: () => t0, ServerRouter: () => $x, StaticRouter: () => hx, StaticRouterProvider: () => zl, UNSAFE_AwaitContextProvider: () => t2, UNSAFE_DataRouterContext: () => Tr, UNSAFE_DataRouterStateContext: () => Kr, UNSAFE_ErrorResponseImpl: () => lt, UNSAFE_FetchersContext: () => to, UNSAFE_FrameworkContext: () => xr, UNSAFE_LocationContext: () => oi, UNSAFE_NavigationContext: () => mt, UNSAFE_RSCDefaultRootErrorBoundary: () => n4, UNSAFE_RemixErrorBoundary: () => no, UNSAFE_RouteContext: () => It, UNSAFE_ServerMode: () => w0, UNSAFE_SingleFetchRedirectSymbol: () => Ar, UNSAFE_ViewTransitionContext: () => eo, UNSAFE_WithComponentProps: () => R2, UNSAFE_WithErrorBoundaryProps: () => N2, UNSAFE_WithHydrateFallbackProps: () => C2, UNSAFE_createBrowserHistory: () => Za, UNSAFE_createClientRoutes: () => Gi, UNSAFE_createClientRoutesWithHMRRevalidationOptOut: () => kc, UNSAFE_createHashHistory: () => nc, UNSAFE_createMemoryHistory: () => rc, UNSAFE_createRouter: () => Bi, UNSAFE_decodeViaTurboStream: () => qi, UNSAFE_getHydrationData: () => jc, UNSAFE_getPatchRoutesOnNavigationFunction: () => Rc, UNSAFE_getTurboStreamSingleFetchDataStrategy: () => xc, UNSAFE_hydrationRouteProperties: () => Yi, UNSAFE_invariant: () => G, UNSAFE_mapRouteProperties: () => Rn, UNSAFE_shouldHydrateRouteLoader: () => li, UNSAFE_useFogOFWarDiscovery: () => Sc, UNSAFE_useScrollRestoration: () => a0, UNSAFE_withComponentProps: () => mc, UNSAFE_withErrorBoundaryProps: () => vc, UNSAFE_withHydrateFallbackProps: () => gc, createBrowserRouter: () => rx, createContext: () => ic, createCookie: () => zc, createCookieSessionStorage: () => Zx, createHashRouter: () => nx, createMemoryRouter: () => dc, createMemorySessionStorage: () => Jx, createPath: () => He, createRequestHandler: () => Kx, createRoutesFromChildren: () => Qa, createRoutesFromElements: () => b2, createRoutesStub: () => zx, createSearchParams: () => kl, createSession: () => Ic, createSessionStorage: () => k0, createStaticHandler: () => mx, createStaticRouter: () => Ol, data: () => bp, generatePath: () => Rw, href: () => e4, isCookie: () => Oc, isRouteErrorResponse: () => Be, isSession: () => Xx, matchPath: () => Ui, matchRoutes: () => Ja, parsePath: () => Dt, redirect: () => Hi, redirectDocument: () => lc, renderMatches: () => k2, replace: () => sc, resolvePath: () => ac, unstable_HistoryRouter: () => e0, unstable_RSCStaticRouter: () => o4, unstable_routeRSCServerRequest: () => a4, unstable_setDevServerHooks: () => Bx, unstable_usePrompt: () => fx, unstable_useRoute: () => g2, unstable_useRouterState: () => v2, useActionData: () => Al, useAsyncError: () => p2, useAsyncValue: () => zp, useBeforeUnload: () => dx, useBlocker: () => Op, useFetcher: () => ux, useFetchers: () => cx, useFormAction: () => i0, useHref: () => Pp, useInRouterContext: () => kn, useLinkClickHandler: () => n0, useLoaderData: () => _l, useLocation: () => Ke, useMatch: () => i2, useMatches: () => Pl, useNavigate: () => En, useNavigation: () => $p, useNavigationType: () => n2, useOutlet: () => _p, useOutletContext: () => s2, useParams: () => Ml, useResolvedPath: () => Vi, useRevalidator: () => f2, useRouteError: () => Wi, useRouteLoaderData: () => h2, useRoutes: () => Ap, useSearchParams: () => sx, useSubmit: () => Pc, useViewTransitionState: () => o0 });
var Ot = j(te(), 1);
var B = j(te(), 1);
var V = j(te(), 1);
var gr = j(te(), 1);
var at = j(te(), 1);
var K = j(te(), 1);
var q2 = j(te(), 1);
var ri = j(te(), 1);
var hp = j(te(), 1);
var U = j(te(), 1);
var mr = j(te(), 1);
var gw = (e6) => {
  throw TypeError(e6);
};
var vw = (e6, t, r) => t.has(e6) || gw("Cannot " + r);
var pr = (e6, t, r) => (vw(e6, t, "read from private field"), r ? r.call(e6) : t.get(e6));
var vl = (e6, t, r) => t.has(e6) ? gw("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e6) : t.set(e6, r);
var Yr = (e6, t, r, n) => (vw(e6, t, "write to private field"), n ? n.call(e6, r) : t.set(e6, r), r);
var Rl = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i;
var Sl = /^[\\/]{2}/;
function yw(e6, t) {
  return t + e6.replace(/\\/g, "/");
}
var vp = ((e6) => (e6.Pop = "POP", e6.Push = "PUSH", e6.Replace = "REPLACE", e6))(vp || {});
var $y = "popstate";
function Qu(e6) {
  return typeof e6 == "object" && e6 != null && "pathname" in e6 && "search" in e6 && "hash" in e6 && "state" in e6 && "key" in e6;
}
function rc(e6 = {}) {
  let { initialEntries: t = ["/"], initialIndex: r, v5Compat: n = false } = e6, i;
  i = t.map((p, v) => c(p, typeof p == "string" ? null : p.state, v === 0 ? "default" : void 0, typeof p == "string" ? void 0 : p.mask));
  let a = s(r ?? i.length - 1), o = "POP", l = null;
  function s(p) {
    return Math.min(Math.max(p, 0), i.length - 1);
  }
  function u() {
    return i[a];
  }
  function c(p, v = null, y, g) {
    let m = wn(i ? u().pathname : "/", p, v, y, g);
    return Re(m.pathname.charAt(0) === "/", `relative pathnames are not supported in memory history: ${JSON.stringify(p)}`), m;
  }
  function d(p) {
    return typeof p == "string" ? p : He(p);
  }
  return { get index() {
    return a;
  }, get action() {
    return o;
  }, get location() {
    return u();
  }, createHref: d, createURL(p) {
    return new URL(d(p), "http://localhost");
  }, encodeLocation(p) {
    let v = typeof p == "string" ? Dt(p) : p;
    return { pathname: v.pathname || "", search: v.search || "", hash: v.hash || "" };
  }, push(p, v) {
    o = "PUSH";
    let y = Qu(p) ? p : c(p, v);
    a += 1, i.splice(a, i.length, y), n && l && l({ action: o, location: y, delta: 1 });
  }, replace(p, v) {
    o = "REPLACE";
    let y = Qu(p) ? p : c(p, v);
    i[a] = y, n && l && l({ action: o, location: y, delta: 0 });
  }, go(p) {
    o = "POP";
    let v = s(a + p), y = i[v];
    a = v, l && l({ action: o, location: y, delta: p });
  }, listen(p) {
    return l = p, () => {
      l = null;
    };
  } };
}
function Za(e6 = {}) {
  function t(n, i) {
    let a = i.state?.masked, { pathname: o, search: l, hash: s } = a || n.location;
    return wn("", { pathname: o, search: l, hash: s }, i.state && i.state.usr || null, i.state && i.state.key || "default", a ? { pathname: n.location.pathname, search: n.location.search, hash: n.location.hash } : void 0);
  }
  function r(n, i) {
    return typeof i == "string" ? i : He(i);
  }
  return ww(t, r, null, e6);
}
function nc(e6 = {}) {
  function t(i, a) {
    let { pathname: o = "/", search: l = "", hash: s = "" } = Dt(i.location.hash.substring(1));
    return !o.startsWith("/") && !o.startsWith(".") && (o = "/" + o), wn("", { pathname: o, search: l, hash: s }, a.state && a.state.usr || null, a.state && a.state.key || "default");
  }
  function r(i, a) {
    let o = i.document.querySelector("base"), l = "";
    if (o && o.getAttribute("href")) {
      let s = i.location.href, u = s.indexOf("#");
      l = u === -1 ? s : s.slice(0, u);
    }
    return l + "#" + (typeof a == "string" ? a : He(a));
  }
  function n(i, a) {
    Re(i.pathname.charAt(0) === "/", `relative pathnames are not supported in hash history.push(${JSON.stringify(a)})`);
  }
  return ww(t, r, n, e6);
}
function G(e6, t) {
  if (e6 === false || e6 === null || typeof e6 > "u") throw new Error(t);
}
function Re(e6, t) {
  if (!e6) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {
    }
  }
}
function gE() {
  return Math.random().toString(36).substring(2, 10);
}
function zy(e6, t) {
  return { usr: e6.state, key: e6.key, idx: t, masked: e6.mask ? { pathname: e6.pathname, search: e6.search, hash: e6.hash } : void 0 };
}
function wn(e6, t, r = null, n, i) {
  return { pathname: typeof e6 == "string" ? e6 : e6.pathname, search: "", hash: "", ...typeof t == "string" ? Dt(t) : t, state: r, key: t && t.key || n || gE(), mask: i };
}
function He({ pathname: e6 = "/", search: t = "", hash: r = "" }) {
  return t && t !== "?" && (e6 += t.charAt(0) === "?" ? t : "?" + t), r && r !== "#" && (e6 += r.charAt(0) === "#" ? r : "#" + r), e6;
}
function Dt(e6) {
  let t = {};
  if (e6) {
    let r = e6.indexOf("#");
    r >= 0 && (t.hash = e6.substring(r), e6 = e6.substring(0, r));
    let n = e6.indexOf("?");
    n >= 0 && (t.search = e6.substring(n), e6 = e6.substring(0, n)), e6 && (t.pathname = e6);
  }
  return t;
}
function ww(e6, t, r, n = {}) {
  let { window: i = document.defaultView, v5Compat: a = false } = n, o = i.history, l = "POP", s = null, u = c();
  u == null && (u = 0, o.replaceState({ ...o.state, idx: u }, ""));
  function c() {
    return (o.state || { idx: null }).idx;
  }
  function d() {
    l = "POP";
    let g = c(), m = g == null ? null : g - u;
    u = g, s && s({ action: l, location: y.location, delta: m });
  }
  function f(g, m) {
    l = "PUSH";
    let h = Qu(g) ? g : wn(y.location, g, m);
    r && r(h, g), u = c() + 1;
    let w = zy(h, u), b = y.createHref(h.mask || h);
    try {
      o.pushState(w, "", b);
    } catch (k) {
      if (k instanceof DOMException && k.name === "DataCloneError") throw k;
      i.location.assign(b);
    }
    a && s && s({ action: l, location: y.location, delta: 1 });
  }
  function p(g, m) {
    l = "REPLACE";
    let h = Qu(g) ? g : wn(y.location, g, m);
    r && r(h, g), u = c();
    let w = zy(h, u), b = y.createHref(h.mask || h);
    o.replaceState(w, "", b), a && s && s({ action: l, location: y.location, delta: 0 });
  }
  function v(g) {
    return xw(i, g);
  }
  let y = { get action() {
    return l;
  }, get location() {
    return e6(i, o);
  }, listen(g) {
    if (s) throw new Error("A history only accepts one active listener");
    return i.addEventListener($y, d), s = g, () => {
      i.removeEventListener($y, d), s = null;
    };
  }, createHref(g) {
    return t(i, g);
  }, createURL: v, encodeLocation(g) {
    let m = v(g);
    return { pathname: m.pathname, search: m.search, hash: m.hash };
  }, push: f, replace: p, go(g) {
    return o.go(g);
  } };
  return y;
}
function xw(e6, t, r = false) {
  let n = "http://localhost";
  e6 && (n = e6.location.origin !== "null" ? e6.location.origin : e6.location.href), G(n, "No window.location.(origin|href) available to create URL");
  let i = typeof t == "string" ? t : He(t);
  return i = i.replace(/ $/, "%20"), !r && Sl.test(i) && (i = n + i), new URL(i, n);
}
function ic(e6) {
  return { defaultValue: e6 };
}
var yl;
var yr = class {
  constructor(e6) {
    if (vl(this, yl, /* @__PURE__ */ new Map()), e6) for (let [t, r] of e6) this.set(t, r);
  }
  get(e6) {
    if (pr(this, yl).has(e6)) return pr(this, yl).get(e6);
    if (e6.defaultValue !== void 0) return e6.defaultValue;
    throw new Error("No value found for context");
  }
  set(e6, t) {
    pr(this, yl).set(e6, t);
  }
};
yl = /* @__PURE__ */ new WeakMap();
var vE = /* @__PURE__ */ new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function yE(e6) {
  return vE.has(e6);
}
var wE = /* @__PURE__ */ new Set(["lazy", "caseSensitive", "path", "id", "index", "middleware", "children"]);
function xE(e6) {
  return wE.has(e6);
}
function bE(e6) {
  return e6.index === true;
}
function xn(e6, t, r = [], n = {}, i = false) {
  return e6.map((a, o) => {
    let l = [...r, String(o)], s = typeof a.id == "string" ? a.id : l.join("-");
    if (G(a.index !== true || !a.children, "Cannot specify children on an index route"), G(i || !n[s], `Found a route id collision on id "${s}".  Route id's must be globally unique within Data Router usages`), bE(a)) {
      let u = { ...a, id: s };
      return n[s] = Oy(u, t(u)), u;
    } else {
      let u = { ...a, id: s, children: void 0 };
      return n[s] = Oy(u, t(u)), a.children && (u.children = xn(a.children, t, l, n, i)), u;
    }
  });
}
function Oy(e6, t) {
  return Object.assign(e6, { ...t, ...typeof t.lazy == "object" && t.lazy != null ? { lazy: { ...e6.lazy, ...t.lazy } } : {} });
}
function Ja(e6, t, r = "/") {
  return St(e6, t, r, false);
}
function St(e6, t, r, n, i) {
  let a = typeof t == "string" ? Dt(t) : t, o = Ze(a.pathname || "/", r);
  if (o == null) return null;
  let l = i ?? wl(e6), s = null, u = Cw(o);
  for (let c = 0; s == null && c < l.length; ++c) s = PE(l[c], u, n);
  return s;
}
function bw(e6, t) {
  let { route: r, pathname: n, params: i } = e6;
  return { id: r.id, pathname: n, params: i, data: t[r.id], loaderData: t[r.id], handle: r.handle };
}
function wl(e6) {
  let t = kw(e6);
  return kE(t), t;
}
function kw(e6, t = [], r = [], n = "", i = false) {
  let a = (o, l, s = i, u) => {
    let c = { relativePath: u === void 0 ? o.path || "" : u, caseSensitive: o.caseSensitive === true, childrenIndex: l, route: o };
    if (c.relativePath.startsWith("/")) {
      if (!c.relativePath.startsWith(n) && s) return;
      G(c.relativePath.startsWith(n), `Absolute route path "${c.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), c.relativePath = c.relativePath.slice(n.length);
    }
    let d = nr([n, c.relativePath]), f = r.concat(c);
    o.children && o.children.length > 0 && (G(o.index !== true, `Index routes must not have child routes. Please remove all child routes from route path "${d}".`), kw(o.children, t, f, d, s)), !(o.path == null && !o.index) && t.push({ path: d, score: LE(d, o.index), routesMeta: f.map((p, v) => {
      let [y, g] = yp(p.relativePath, p.caseSensitive, v === f.length - 1);
      return { ...p, matcher: y, compiledParams: g };
    }) });
  };
  return e6.forEach((o, l) => {
    if (o.path === "" || !o.path?.includes("?")) a(o, l);
    else for (let s of Ew(o.path)) a(o, l, true, s);
  }), t;
}
function Ew(e6) {
  let t = e6.split("/");
  if (t.length === 0) return [];
  let [r, ...n] = t, i = r.endsWith("?"), a = r.replace(/\?$/, "");
  if (n.length === 0) return i ? [a, ""] : [a];
  let o = Ew(n.join("/")), l = [];
  return l.push(...o.map((s) => s === "" ? a : [a, s].join("/"))), i && l.push(...o), l.map((s) => e6.startsWith("/") && s === "" ? "/" : s);
}
function kE(e6) {
  e6.sort((t, r) => t.score !== r.score ? r.score - t.score : ME(t.routesMeta.map((n) => n.childrenIndex), r.routesMeta.map((n) => n.childrenIndex)));
}
var EE = /^:[\w-]+$/;
var RE = 3;
var SE = 2;
var CE = 1;
var DE = 10;
var NE = -2;
var Iy = (e6) => e6 === "*";
function LE(e6, t) {
  let r = e6.split("/"), n = r.length;
  return r.some(Iy) && (n += NE), t && (n += SE), r.filter((i) => !Iy(i)).reduce((i, a) => i + (EE.test(a) ? RE : a === "" ? CE : DE), n);
}
function ME(e6, t) {
  return e6.length === t.length && e6.slice(0, -1).every((n, i) => n === t[i]) ? e6[e6.length - 1] - t[t.length - 1] : 0;
}
function PE(e6, t, r = false) {
  let { routesMeta: n } = e6, i = {}, a = "/", o = [];
  for (let l = 0; l < n.length; ++l) {
    let s = n[l], u = l === n.length - 1, c = a === "/" ? t : t.slice(a.length) || "/", d = { path: s.relativePath, caseSensitive: s.caseSensitive, end: u }, f = s.matcher && s.compiledParams ? Sw(d, c, s.matcher, s.compiledParams) : Ui(d, c), p = s.route;
    if (!f && u && r && !n[n.length - 1].route.index && (f = Ui({ path: s.relativePath, caseSensitive: s.caseSensitive, end: false }, c)), !f) return null;
    Object.assign(i, f.params), o.push({ params: i, pathname: nr([a, f.pathname]), pathnameBase: AE(nr([a, f.pathnameBase])), route: p }), f.pathnameBase !== "/" && (a = nr([a, f.pathnameBase]));
  }
  return o;
}
function Rw(e6, t = {}) {
  let r = e6;
  r.endsWith("*") && r !== "*" && !r.endsWith("/*") && (Re(false, `Route path "${r}" will be treated as if it were "${r.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/, "/*")}".`), r = r.replace(/\*$/, "/*"));
  let n = r.startsWith("/") ? "/" : "", i = (o) => o == null ? "" : typeof o == "string" ? o : String(o), a = r.split(/\/+/).map((o, l, s) => {
    if (l === s.length - 1 && o === "*") return i(t["*"]);
    let c = o.match(/^:([\w-]+)(\??)(.*)/);
    if (c) {
      let [, d, f, p] = c, v = t[d];
      return G(f === "?" || v != null, `Missing ":${d}" param`), encodeURIComponent(i(v)) + p;
    }
    return o.replace(/\?$/g, "");
  }).filter((o) => !!o);
  return n + a.join("/");
}
function Ui(e6, t) {
  typeof e6 == "string" && (e6 = { path: e6, caseSensitive: false, end: true });
  let [r, n] = yp(e6.path, e6.caseSensitive, e6.end);
  return Sw(e6, t, r, n);
}
function Sw(e6, t, r, n) {
  let i = t.match(r);
  if (!i) return null;
  let a = i[0], o = qa(a, 1), l = i.slice(1);
  return { params: n.reduce((u, { paramName: c, isOptional: d }, f) => {
    if (c === "*") {
      let v = l[f] || "";
      o = qa(a.slice(0, a.length - v.length), 1);
    }
    let p = l[f];
    return d && !p ? u[c] = void 0 : u[c] = (p || "").replace(/%2F/g, "/"), u;
  }, {}), pathname: a, pathnameBase: o, pattern: e6 };
}
function yp(e6, t = false, r = true) {
  Re(e6 === "*" || !e6.endsWith("*") || e6.endsWith("/*"), `Route path "${e6}" will be treated as if it were "${e6.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e6.replace(/\*$/, "/*")}".`);
  let n = [], i = "^" + e6.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, l, s, u, c) => {
    if (n.push({ paramName: l, isOptional: s != null }), s) {
      let d = c.charAt(u + o.length);
      return d && d !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
    }
    return "/([^\\/]+)";
  }).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return e6.endsWith("*") ? (n.push({ paramName: "*" }), i += e6 === "*" || e6 === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? i += "\\/*$" : e6 !== "" && e6 !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), n];
}
function Cw(e6) {
  try {
    return e6.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
  } catch (t) {
    return Re(false, `The URL path "${e6}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e6;
  }
}
function Ze(e6, t) {
  if (t === "/") return e6;
  if (!e6.toLowerCase().startsWith(t.toLowerCase())) return null;
  let r = t.endsWith("/") ? t.length - 1 : t.length, n = e6.charAt(r);
  return n && n !== "/" ? null : e6.slice(r) || "/";
}
function _E({ basename: e6, pathname: t }) {
  return t === "/" ? e6 : nr([e6, t]);
}
var wp = (e6) => Rl.test(e6);
function ac(e6, t = "/") {
  let { pathname: r, search: n = "", hash: i = "" } = typeof e6 == "string" ? Dt(e6) : e6, a;
  return r ? (r = xp(r), r.startsWith("/") || r.startsWith("\\") ? a = jy(r.substring(1), "/") : a = jy(r, t)) : a = t, { pathname: a, search: TE(n), hash: FE(i) };
}
function jy(e6, t) {
  let r = qa(t).split("/");
  return e6.split("/").forEach((i) => {
    i === ".." ? r.length > 1 && r.pop() : i !== "." && r.push(i);
  }), r.length > 1 ? r.join("/") : "/";
}
function Xh(e6, t, r, n) {
  return `Cannot include a '${e6}' character in a manually specified \`to.${t}\` field [${JSON.stringify(n)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Dw(e6) {
  return e6.filter((t, r) => r === 0 || t.route.path && t.route.path.length > 0);
}
function oc(e6) {
  let t = Dw(e6);
  return t.map((r, n) => n === t.length - 1 ? r.pathname : r.pathnameBase);
}
function Cl(e6, t, r, n = false) {
  let i;
  typeof e6 == "string" ? i = Dt(e6) : (i = { ...e6 }, G(!i.pathname || !i.pathname.includes("?"), Xh("?", "pathname", "search", i)), G(!i.pathname || !i.pathname.includes("#"), Xh("#", "pathname", "hash", i)), G(!i.search || !i.search.includes("#"), Xh("#", "search", "hash", i)));
  let a = e6 === "" || i.pathname === "", o = a ? "/" : i.pathname, l;
  if (o == null) l = r;
  else {
    let d = t.length - 1;
    if (!n && o.startsWith("..")) {
      let f = o.split("/");
      for (; f[0] === ".."; ) f.shift(), d -= 1;
      i.pathname = f.join("/");
    }
    l = d >= 0 ? t[d] : "/";
  }
  let s = ac(i, l), u = o && o !== "/" && o.endsWith("/"), c = (a || o === ".") && r.endsWith("/");
  return !s.pathname.endsWith("/") && (u || c) && (s.pathname += "/"), s;
}
var xp = (e6) => e6.replace(/[\\/]{2,}/g, "/");
var nr = (e6) => xp(e6.join("/"));
function qa(e6, t = 0) {
  let r = e6.length;
  for (; r > t && e6.charCodeAt(r - 1) === 47; ) r--;
  return r === e6.length ? e6 : e6.slice(0, r);
}
var AE = (e6) => qa(e6).replace(/^\/*/, "/");
var TE = (e6) => !e6 || e6 === "?" ? "" : e6.startsWith("?") ? e6 : "?" + e6;
var FE = (e6) => !e6 || e6 === "#" ? "" : e6.startsWith("#") ? e6 : "#" + e6;
var $E = class {
  constructor(e6, t) {
    this.type = "DataWithResponseInit", this.data = e6, this.init = t || null;
  }
};
function bp(e6, t) {
  return new $E(e6, typeof t == "number" ? { status: t } : t);
}
var Hi = (e6, t = 302) => {
  let r = t;
  typeof r == "number" ? r = { status: r } : typeof r.status > "u" && (r.status = 302);
  let n = new Headers(r.headers);
  return n.set("Location", e6), new Response(null, { ...r, headers: n });
};
var lc = (e6, t) => {
  let r = Hi(e6, t);
  return r.headers.set("X-Remix-Reload-Document", "true"), r;
};
var sc = (e6, t) => {
  let r = Hi(e6, t);
  return r.headers.set("X-Remix-Replace", "true"), r;
};
var kp = ["EvalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"];
var lt = class {
  constructor(e6, t, r, n = false) {
    this.status = e6, this.statusText = t || "", this.internal = n, r instanceof Error ? (this.data = r.toString(), this.error = r) : this.data = r;
  }
};
function Be(e6) {
  return e6 != null && typeof e6.status == "number" && typeof e6.statusText == "string" && typeof e6.internal == "boolean" && "data" in e6;
}
function vn(e6) {
  let t = e6.map((r) => r.route.path).filter(Boolean);
  return nr(t) || "/";
}
var Nw = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Lw(e6, t) {
  let r = e6;
  if (typeof r != "string" || !Rl.test(r)) return { absoluteURL: void 0, isExternal: false, to: r };
  let n = r, i = false;
  if (Nw) try {
    let a = new URL(window.location.href), o = Sl.test(r) ? new URL(yw(r, a.protocol)) : new URL(r), l = Ze(o.pathname, t);
    o.origin === a.origin && l != null ? r = l + o.search + o.hash : i = true;
  } catch {
    Re(false, `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`);
  }
  return { absoluteURL: n, isExternal: i, to: r };
}
var ni = /* @__PURE__ */ Symbol("Uninstrumented");
function Mw(e6, t) {
  let r = { lazy: [], "lazy.loader": [], "lazy.action": [], "lazy.middleware": [], middleware: [], loader: [], action: [] };
  e6.forEach((i) => i({ id: t.id, index: t.index, path: t.path, instrument(a) {
    let o = Object.keys(r);
    for (let l of o) a[l] && r[l].push(a[l]);
  } }));
  let n = {};
  if (typeof t.lazy == "function" && r.lazy.length > 0) {
    let i = Ii(r.lazy, t.lazy, () => {
    });
    i && (n.lazy = i);
  }
  if (typeof t.lazy == "object") {
    let i = t.lazy;
    ["middleware", "loader", "action"].forEach((a) => {
      let o = i[a], l = r[`lazy.${a}`];
      if (typeof o == "function" && l.length > 0) {
        let s = Ii(l, o, () => {
        });
        s && (n.lazy = Object.assign(n.lazy || {}, { [a]: s }));
      }
    });
  }
  return ["loader", "action"].forEach((i) => {
    let a = t[i];
    if (typeof a == "function" && r[i].length > 0) {
      let o = a[ni] ?? a, l = Ii(r[i], o, (...s) => Uy(s[0]));
      l && (i === "loader" && o.hydrate === true && (l.hydrate = true), l[ni] = o, n[i] = l);
    }
  }), t.middleware && t.middleware.length > 0 && r.middleware.length > 0 && (n.middleware = t.middleware.map((i) => {
    let a = i[ni] ?? i, o = Ii(r.middleware, a, (...l) => Uy(l[0]));
    return o ? (o[ni] = a, o) : i;
  })), n;
}
function zE(e6, t) {
  let r = { navigate: [], fetch: [] };
  if (t.forEach((n) => n({ instrument(i) {
    let a = Object.keys(i);
    for (let o of a) i[o] && r[o].push(i[o]);
  } })), r.navigate.length > 0) {
    let n = e6.navigate[ni] ?? e6.navigate, i = Ii(r.navigate, n, (...a) => {
      let [o, l] = a;
      return { to: typeof o == "number" || typeof o == "string" ? o : o ? He(o) : ".", ...Hy(e6, l ?? {}) };
    });
    i && (i[ni] = n, e6.navigate = i);
  }
  if (r.fetch.length > 0) {
    let n = e6.fetch[ni] ?? e6.fetch, i = Ii(r.fetch, n, (...a) => {
      let [o, , l, s] = a;
      return { href: l ?? ".", fetcherKey: o, ...Hy(e6, s ?? {}) };
    });
    i && (i[ni] = n, e6.fetch = i);
  }
  return e6;
}
function Pw(e6, t) {
  let r = { request: [] };
  t.forEach((i) => i({ instrument(a) {
    let o = Object.keys(a);
    for (let l of o) a[l] && r[l].push(a[l]);
  } }));
  let n = e6;
  return r.request.length > 0 && (n = Ii(r.request, e6, (...i) => {
    let [a, o] = i;
    return { request: Aw(a), context: o != null ? Tw(o) : o };
  })), n;
}
function Ii(e6, t, r) {
  return e6.length === 0 ? null : async (...n) => {
    let i = await _w(e6, r(...n), () => t(...n), e6.length - 1);
    if (i.type === "error") throw i.value;
    return i.value;
  };
}
async function _w(e6, t, r, n) {
  let i = e6[n], a;
  if (i) {
    let o, l = async () => (o ? console.error("You cannot call instrumented handlers more than once") : o = _w(e6, t, r, n - 1), a = await o, G(a, "Expected a result"), a.type === "error" && a.value instanceof Error ? { status: "error", error: a.value } : { status: "success", error: void 0 });
    try {
      await i(l, t);
    } catch (s) {
      console.error("An instrumentation function threw an error:", s);
    }
    o || await l(), await o;
  } else try {
    a = { type: "success", value: await r() };
  } catch (o) {
    a = { type: "error", value: o };
  }
  return a || { type: "error", value: new Error("No result assigned in instrumentation chain.") };
}
function Uy(e6) {
  let { request: t, context: r, params: n, pattern: i } = e6;
  return { request: Aw(t), params: { ...n }, pattern: i, context: Tw(r) };
}
function Hy(e6, t) {
  return { currentUrl: He(e6.state.location), ..."formMethod" in t ? { formMethod: t.formMethod } : {}, ..."formEncType" in t ? { formEncType: t.formEncType } : {}, ..."formData" in t ? { formData: t.formData } : {}, ..."body" in t ? { body: t.body } : {} };
}
function Aw(e6) {
  return { method: e6.method, url: e6.url, headers: { get: (...t) => e6.headers.get(...t) } };
}
function Tw(e6) {
  if (IE(e6)) {
    let t = { ...e6 };
    return Object.freeze(t), t;
  } else return { get: (t) => e6.get(t) };
}
var OE = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function IE(e6) {
  if (e6 === null || typeof e6 != "object") return false;
  let t = Object.getPrototypeOf(e6);
  return t === Object.prototype || t === null || Object.getOwnPropertyNames(t).sort().join("\0") === OE;
}
var By = new URL("http://localhost");
function Ep(e6) {
  if (e6.createURL) return e6.createURL("/");
  try {
    return new URL(e6.createHref("/"), By);
  } catch {
    return By;
  }
}
function Qh(e6, t) {
  return e6.origin === t.origin && (e6.origin !== "null" || e6.protocol === t.protocol && e6.host === t.host);
}
function jE(e6, t) {
  if (e6.startsWith("//")) return true;
  let r = t.protocol.toLowerCase();
  return e6.toLowerCase().startsWith(r) ? t.host === "" || e6.slice(r.length).startsWith("//") : false;
}
function ji(e6, t, r, n) {
  let i = null;
  try {
    i = e6 == null ? null : new URL(e6, r);
  } catch {
  }
  let a = new URL(t, r), o = i != null && !Qh(i, r), l = !Qh(a, r);
  if (n === "reject") {
    if (o || l) throw new Error("External navigation is not allowed");
  } else if (l && (i == null || !jE(e6, i) || !Qh(i, a))) throw new Error("External navigation is not allowed");
}
var Fw = ["POST", "PUT", "PATCH", "DELETE"];
var UE = new Set(Fw);
var HE = ["GET", ...Fw];
var BE = new Set(HE);
var $w = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
var VE = /* @__PURE__ */ new Set([307, 308]);
var Ba = { state: "idle", location: void 0, matches: void 0, historyAction: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
var Dl = { state: "idle", data: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
var gn = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 };
var zw = (e6) => ({ hasErrorBoundary: !!e6.hasErrorBoundary });
var Ow = "remix-router-transitions";
var Iw = /* @__PURE__ */ Symbol("ResetLoaderData");
var Oi;
var Ia;
var ti;
var ja;
var WE = class {
  constructor(e6) {
    vl(this, Oi), vl(this, Ia), vl(this, ti), vl(this, ja), Yr(this, Oi, e6), Yr(this, Ia, wl(e6));
  }
  get stableRoutes() {
    return pr(this, Oi);
  }
  get activeRoutes() {
    return pr(this, ti) ?? pr(this, Oi);
  }
  get branches() {
    return pr(this, ja) ?? pr(this, Ia);
  }
  get hasHMRRoutes() {
    return pr(this, ti) != null;
  }
  setRoutes(e6) {
    Yr(this, Oi, e6), Yr(this, Ia, wl(e6));
  }
  setHmrRoutes(e6) {
    Yr(this, ti, e6), Yr(this, ja, wl(e6));
  }
  commitHmrRoutes() {
    pr(this, ti) && (Yr(this, Oi, pr(this, ti)), Yr(this, Ia, pr(this, ja)), Yr(this, ti, void 0), Yr(this, ja, void 0));
  }
};
Oi = /* @__PURE__ */ new WeakMap();
Ia = /* @__PURE__ */ new WeakMap();
ti = /* @__PURE__ */ new WeakMap();
ja = /* @__PURE__ */ new WeakMap();
function Bi(e6) {
  let t = e6.window ? e6.window : typeof window < "u" ? window : void 0, r = typeof t < "u" && typeof t.document < "u" && typeof t.document.createElement < "u";
  G(e6.routes.length > 0, "You must provide a non-empty routes array to createRouter");
  let n = e6.hydrationRouteProperties || [], i = e6.mapRouteProperties || zw, a = i;
  if (e6.instrumentations) {
    let E = e6.instrumentations;
    a = (C) => ({ ...i(C), ...Mw(E.map((M) => M.route).filter(Boolean), C) });
  }
  let o = {}, l = new WE(xn(e6.routes, a, void 0, o)), s = e6.basename || "/";
  s.startsWith("/") || (s = `/${s}`);
  let u = e6.dataStrategy || QE, c = { ...e6.future }, d = null, f = /* @__PURE__ */ new Set(), p = null, v = null, y = null, g = null, m = e6.hydrationData != null, h = St(l.activeRoutes, e6.history.location, s, false, l.branches), w = false, b = null, k, L;
  if (h == null && !e6.patchRoutesOnNavigation) {
    let E = Qe(404, { pathname: e6.history.location.pathname }), { matches: C, route: M } = Ha(l.activeRoutes);
    k = true, L = !k, h = C, b = { [M.id]: E };
  } else if (h && !e6.hydrationData && hs(h, l.activeRoutes, e6.history.location.pathname).active && (h = null), h) if (h.some((E) => E.route.lazy)) k = false, L = !k;
  else if (!h.some((E) => Cp(E.route))) k = true, L = !k;
  else {
    let E = e6.hydrationData ? e6.hydrationData.loaderData : null, C = e6.hydrationData ? e6.hydrationData.errors : null, M = h;
    if (C) {
      let F = h.findIndex(($) => C[$.route.id] !== void 0);
      M = M.slice(0, F + 1);
    }
    L = false, k = true, M.forEach((F) => {
      let $ = jw(F.route, E, C);
      L = L || $.renderFallback, k = k && !$.shouldLoad;
    });
  }
  else {
    k = false, L = !k, h = [];
    let E = hs(null, l.activeRoutes, e6.history.location.pathname);
    E.active && E.matches && (w = true, h = E.matches);
  }
  let D, x = { historyAction: e6.history.action, location: e6.history.location, matches: h, initialized: k, renderFallback: L, navigation: Ba, restoreScrollPosition: e6.hydrationData != null ? false : null, preventScrollReset: false, revalidation: "idle", loaderData: e6.hydrationData && e6.hydrationData.loaderData || {}, actionData: e6.hydrationData && e6.hydrationData.actionData || null, errors: e6.hydrationData && e6.hydrationData.errors || b, fetchers: /* @__PURE__ */ new Map(), blockers: /* @__PURE__ */ new Map() }, S = "POP", N = null, A = false, P, _ = false, I = /* @__PURE__ */ new Map(), re = null, Q = false, oe = false, _e = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map(), Ye = 0, Ae = -1, Er = /* @__PURE__ */ new Map(), yt = /* @__PURE__ */ new Set(), ar = /* @__PURE__ */ new Map(), or = /* @__PURE__ */ new Map(), Xt = /* @__PURE__ */ new Set(), wi = /* @__PURE__ */ new Map(), ds, wo = null;
  function k3() {
    if (d = e6.history.listen(({ action: E, location: C, delta: M }) => {
      if (ds) {
        ds(), ds = void 0;
        return;
      }
      Re(wi.size === 0 || M != null, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");
      let F = qm({ currentLocation: x.location, nextLocation: C, historyAction: E });
      if (F && M != null) {
        let $ = new Promise((Z) => {
          ds = Z;
        });
        e6.history.go(M * -1), fs(F, { state: "blocked", location: C, proceed() {
          fs(F, { state: "proceeding", proceed: void 0, reset: void 0, location: C }), $.then(() => e6.history.go(M));
        }, reset() {
          let Z = new Map(x.blockers);
          Z.set(F, gn), wt({ blockers: Z });
        } }), N?.resolve(), N = null;
        return;
      }
      return xi(E, C);
    }), r) {
      iR(t, I);
      let E = () => aR(t, I);
      t.addEventListener("pagehide", E), re = () => t.removeEventListener("pagehide", E);
    }
    return x.initialized || xi("POP", x.location, { initialHydration: true }), D;
  }
  function E3() {
    d && d(), re && re(), f.clear(), P && P.abort(), x.fetchers.forEach((E, C) => Sd(x.fetchers, C)), x.blockers.forEach((E, C) => Ym(C));
  }
  function R3(E) {
    if (f.add(E), p) {
      let { newErrors: C } = p;
      p = null, E(x, { deletedFetchers: [], newErrors: C, viewTransitionOpts: void 0, flushSync: false });
    }
    return () => f.delete(E);
  }
  function wt(E, C = {}) {
    E.matches && (E.matches = E.matches.map(($) => {
      let Z = o[$.route.id], q = $.route;
      return q.element !== Z.element || q.errorElement !== Z.errorElement || q.hydrateFallbackElement !== Z.hydrateFallbackElement ? { ...$, route: Z } : $;
    })), x = { ...x, ...E };
    let M = [], F = [];
    x.fetchers.forEach(($, Z) => {
      $.state === "idle" && (Xt.has(Z) ? M.push(Z) : F.push(Z));
    }), Xt.forEach(($) => {
      !x.fetchers.has($) && !le.has($) && M.push($);
    }), f.size === 0 && (p = { newErrors: E.errors ?? null }), [...f].forEach(($) => $(x, { deletedFetchers: M, newErrors: E.errors ?? null, viewTransitionOpts: C.viewTransitionOpts, flushSync: C.flushSync === true })), M.forEach(($) => Sd(x.fetchers, $)), F.forEach(($) => x.fetchers.delete($));
  }
  function la(E, C, { flushSync: M } = {}) {
    let F = x.actionData != null && x.navigation.formMethod != null && Ge(x.navigation.formMethod) && x.navigation.state === "loading" && E.state?._isRedirect !== true, $;
    C.actionData ? Object.keys(C.actionData).length > 0 ? $ = C.actionData : $ = null : F ? $ = x.actionData : $ = null;
    let Z = C.loaderData ? rw(x.loaderData, C.loaderData, C.matches || [], C.errors) : x.loaderData, q = x.blockers;
    q.size > 0 && (q = new Map(q), q.forEach((ee, se) => q.set(se, gn)));
    let J = Q ? false : Km(E, C.matches || x.matches), Y = A === true || x.navigation.formMethod != null && Ge(x.navigation.formMethod) && E.state?._isRedirect !== true;
    l.commitHmrRoutes(), Q || S === "POP" || (S === "PUSH" ? e6.history.push(E, E.state) : S === "REPLACE" && e6.history.replace(E, E.state));
    let ne;
    if (S === "POP") {
      let ee = I.get(x.location.pathname);
      ee && ee.has(E.pathname) ? ne = { currentLocation: x.location, nextLocation: E } : I.has(E.pathname) && (ne = { currentLocation: E, nextLocation: x.location });
    } else if (_) {
      let ee = I.get(x.location.pathname);
      ee ? ee.add(E.pathname) : (ee = /* @__PURE__ */ new Set([E.pathname]), I.set(x.location.pathname, ee)), ne = { currentLocation: x.location, nextLocation: E };
    }
    wt({ ...C, actionData: $, loaderData: Z, historyAction: S, location: E, initialized: true, renderFallback: false, navigation: Ba, revalidation: "idle", restoreScrollPosition: J, preventScrollReset: Y, blockers: q }, { viewTransitionOpts: ne, flushSync: M === true }), S = "POP", A = false, _ = false, Q = false, oe = false, N?.resolve(), N = null, wo?.resolve(), wo = null;
  }
  async function jm(E, C) {
    if (N?.resolve(), N = null, typeof E == "number") {
      N || (N = aw());
      let Ee = N.promise;
      return e6.history.go(E), Ee;
    }
    let M = ip(x.location, x.matches, s, E, C?.fromRouteId, C?.relative), { path: F, submission: $, error: Z } = Yy(false, M, C), q;
    if (C?.mask) {
      let Ee = typeof C.mask == "string" ? Dt(C.mask) : { ...x.location.mask, ...C.mask };
      if (q = { pathname: Ee.pathname ?? "", search: Ee.search ?? "", hash: Ee.hash ?? "" }, Sl.test(q.pathname)) throw new Error("External navigation is not allowed");
      q.pathname.startsWith("\\") && (q.pathname = q.pathname.replace(/^\\+/, "/")), ji(typeof C.mask == "string" ? C.mask : He(C.mask), He(q), e6.history.createURL("/"), "reject");
    }
    let J = x.location, Y = wn(J, F, C && C.state, void 0, q);
    Y = { ...Y, ...e6.history.encodeLocation(Y) }, ji(E == null ? e6.history.createHref(x.location) : typeof E == "string" ? E : He(E), e6.history.createHref(Y.mask || Y), e6.history.createURL("/"), "reject");
    let ne = C && C.replace != null ? C.replace : void 0, ee = "PUSH";
    ne === true ? ee = "REPLACE" : ne === false || $ != null && Ge($.formMethod) && $.formAction === x.location.pathname + x.location.search && (ee = "REPLACE");
    let se = C && "preventScrollReset" in C ? C.preventScrollReset === true : void 0, ae = (C && C.flushSync) === true, ye = qm({ currentLocation: J, nextLocation: Y, historyAction: ee });
    if (ye) {
      fs(ye, { state: "blocked", location: Y, proceed() {
        fs(ye, { state: "proceeding", proceed: void 0, reset: void 0, location: Y }), jm(E, C);
      }, reset() {
        let Ee = new Map(x.blockers);
        Ee.set(ye, gn), wt({ blockers: Ee });
      } });
      return;
    }
    await xi(ee, Y, { submission: $, pendingError: Z, preventScrollReset: se, replace: C && C.replace, enableViewTransition: C && C.viewTransition, flushSync: ae, callSiteDefaultShouldRevalidate: C && C.defaultShouldRevalidate });
  }
  function S3() {
    wo || (wo = aw()), Rd(), wt({ revalidation: "loading" });
    let E = wo.promise;
    return x.navigation.state === "submitting" ? E : x.navigation.state === "idle" ? (xi(x.historyAction, x.location, { startUninterruptedRevalidation: true }), E) : (xi(S || x.historyAction, x.navigation.location, { overrideNavigation: x.navigation, enableViewTransition: _ === true }), E);
  }
  async function xi(E, C, M) {
    P && P.abort(), P = null, S = E, Q = (M && M.startUninterruptedRevalidation) === true, z3(x.location, x.matches), A = (M && M.preventScrollReset) === true, _ = (M && M.enableViewTransition) === true;
    let F = l.activeRoutes, $ = M?.initialHydration && x.matches && x.matches.length > 0 && !w ? x.matches : St(F, C, s, false, l.branches), Z = (M && M.flushSync) === true;
    if ($ && x.initialized && !oe && eR(x.location, C) && !(M && M.submission && Ge(M.submission.formMethod))) {
      la(C, { matches: $ }, { flushSync: Z });
      return;
    }
    let q = hs($, F, C.pathname);
    if (q.active && q.matches && ($ = q.matches), !$) {
      let { error: xe, notFoundMatches: we, route: Ut } = Cd(C.pathname);
      la(C, { matches: we, loaderData: {}, errors: { [Ut.id]: xe } }, { flushSync: Z });
      return;
    }
    let J = M && M.overrideNavigation ? { ...M.overrideNavigation, matches: $, historyAction: E } : void 0;
    P = new AbortController();
    let Y = Ua(e6.history, C, P.signal, M && M.submission), ne = e6.getContext ? await e6.getContext() : new yr(), ee;
    if (M && M.pendingError) ee = [vr($).route.id, { type: "error", error: M.pendingError }];
    else if (M && M.submission && Ge(M.submission.formMethod)) {
      let xe = await C3(Y, C, M.submission, $, E, ne, q.active, M && M.initialHydration === true, { replace: M.replace, flushSync: Z });
      if (xe.shortCircuited) return;
      if (xe.pendingActionResult) {
        let [we, Ut] = xe.pendingActionResult;
        if (ot(Ut) && Be(Ut.error) && Ut.error.status === 404) {
          P = null, la(C, { matches: xe.matches, loaderData: {}, errors: { [we]: Ut.error } });
          return;
        }
      }
      $ = xe.matches || $, ee = xe.pendingActionResult, J = Zh(C, $, E, M.submission), Z = false, q.active = false, Y = Ua(e6.history, Y.url, Y.signal);
    }
    let { shortCircuited: se, matches: ae, loaderData: ye, errors: Ee, workingFetchers: et } = await D3(Y, C, $, E, ne, q.active, J, M && M.submission, M && M.fetcherSubmission, M && M.replace, M && M.initialHydration === true, Z, ee, M && M.callSiteDefaultShouldRevalidate);
    se || (P = null, la(C, { matches: ae || $, ...nw(ee), loaderData: ye, errors: Ee, ...et ? { fetchers: et } : {} }));
  }
  async function C3(E, C, M, F, $, Z, q, J, Y = {}) {
    Rd();
    let ne = rR(C, F, $, M);
    if (wt({ navigation: ne }, { flushSync: Y.flushSync === true }), q) {
      let ae = await ps(F, C.pathname, E.signal);
      if (ae.type === "aborted") return { shortCircuited: true };
      if (ae.type === "error") {
        if (ae.partialMatches.length === 0) {
          let { matches: Ee, route: et } = Ha(l.activeRoutes);
          return { matches: Ee, pendingActionResult: [et.id, { type: "error", error: ae.error }] };
        }
        let ye = vr(ae.partialMatches).route.id;
        return { matches: ae.partialMatches, pendingActionResult: [ye, { type: "error", error: ae.error }] };
      } else if (ae.matches) F = ae.matches;
      else {
        let { notFoundMatches: ye, error: Ee, route: et } = Cd(C.pathname);
        return { matches: ye, pendingActionResult: [et.id, { type: "error", error: Ee }] };
      }
    }
    let ee, se = Va(F, C);
    if (!se.route.action && !se.route.lazy) ee = { type: "error", error: Qe(405, { method: E.method, pathname: C.pathname, routeId: se.route.id }) };
    else {
      let ae = ai(a, o, E, C, F, se, J ? [] : n, Z), ye = await xo(E, C, ae, Z, null);
      if (ee = ye[se.route.id], !ee) {
        for (let Ee of F) if (ye[Ee.route.id]) {
          ee = ye[Ee.route.id];
          break;
        }
      }
      if (E.signal.aborted) return { shortCircuited: true };
    }
    if (ii(ee)) {
      let ae;
      return Y && Y.replace != null ? ae = Y.replace : ae = Jy(ee.response.headers.get("Location"), new URL(E.url), s, e6.history) === x.location.pathname + x.location.search, await bi(E, ee, true, { submission: M, replace: ae }), { shortCircuited: true };
    }
    if (ot(ee)) {
      let ae = vr(F, se.route.id);
      return (Y && Y.replace) !== true && (S = "PUSH"), { matches: F, pendingActionResult: [ae.route.id, ee, se.route.id] };
    }
    return { matches: F, pendingActionResult: [se.route.id, ee] };
  }
  async function D3(E, C, M, F, $, Z, q, J, Y, ne, ee, se, ae, ye) {
    let Ee = q || Zh(C, M, F, J), et = J || Y || iw(Ee), xe = !Q && !ee;
    if (Z) {
      if (xe) {
        let Bt = Um(ae);
        wt({ navigation: Ee, ...Bt !== void 0 ? { actionData: Bt } : {} }, { flushSync: se });
      }
      let pe = await ps(M, C.pathname, E.signal);
      if (pe.type === "aborted") return { shortCircuited: true };
      if (pe.type === "error") {
        if (pe.partialMatches.length === 0) {
          let { matches: Ir, route: an } = Ha(l.activeRoutes);
          return { matches: Ir, loaderData: {}, errors: { [an.id]: pe.error } };
        }
        let Bt = vr(pe.partialMatches).route.id;
        return { matches: pe.partialMatches, loaderData: {}, errors: { [Bt]: pe.error } };
      } else if (pe.matches) M = pe.matches;
      else {
        let { error: Bt, notFoundMatches: Ir, route: an } = Cd(C.pathname);
        return { matches: Ir, loaderData: {}, errors: { [an.id]: Bt } };
      }
    }
    let we = l.activeRoutes, { dsMatches: Ut, revalidatingFetchers: Ht } = qy(E, $, a, o, e6.history, x, M, et, C, ee ? [] : n, ee === true, oe, _e, Xt, ar, yt, we, s, e6.patchRoutesOnNavigation != null, l.branches, ae, ye);
    if (Ae = ++Ye, !e6.dataStrategy && !Ut.some((pe) => pe.shouldLoad) && !Ut.some((pe) => pe.route.middleware && pe.route.middleware.length > 0) && Ht.length === 0) {
      let pe = new Map(x.fetchers), Bt = Vm(pe);
      return la(C, { matches: M, loaderData: {}, errors: ae && ot(ae[1]) ? { [ae[0]]: ae[1].error } : null, ...nw(ae), ...Bt ? { fetchers: pe } : {} }, { flushSync: se }), { shortCircuited: true };
    }
    if (xe) {
      let pe = {};
      if (!Z) {
        pe.navigation = Ee;
        let Bt = Um(ae);
        Bt !== void 0 && (pe.actionData = Bt);
      }
      Ht.length > 0 && (pe.fetchers = N3(Ht)), wt(pe, { flushSync: se });
    }
    Ht.forEach((pe) => {
      nn(pe.key), pe.controller && le.set(pe.key, pe.controller);
    });
    let bo = () => Ht.forEach((pe) => nn(pe.key));
    P && P.signal.addEventListener("abort", bo);
    let { loaderResults: Pn, fetcherResults: sa } = await Hm(Ut, Ht, E, C, $);
    if (E.signal.aborted) return { shortCircuited: true };
    P && P.signal.removeEventListener("abort", bo), Ht.forEach((pe) => le.delete(pe.key));
    let _n = Uu(Pn);
    if (_n) return await bi(E, _n.result, true, { replace: ne }), { shortCircuited: true };
    if (_n = Uu(sa), _n) return yt.add(_n.key), await bi(E, _n.result, true, { replace: ne }), { shortCircuited: true };
    let Or = new Map(x.fetchers), { loaderData: Dd, errors: An } = tw(x, M, Pn, ae, Ht, sa, Or);
    ee && x.errors && (An = { ...x.errors, ...An });
    let ms = Vm(Or), gs = Wm(Ae, Or), vs = ms || gs || Ht.length > 0;
    return { matches: M, loaderData: Dd, errors: An, ...vs ? { workingFetchers: Or } : {} };
  }
  function Um(E) {
    if (E && !ot(E[1])) return { [E[0]]: E[1].data };
    if (x.actionData) return Object.keys(x.actionData).length === 0 ? null : x.actionData;
  }
  function N3(E) {
    let C = new Map(x.fetchers);
    return E.forEach((M) => {
      let F = C.get(M.key), $ = ml(void 0, F ? F.data : void 0);
      C.set(M.key, $);
    }), C;
  }
  async function L3(E, C, M, F) {
    nn(E);
    let $ = (F && F.flushSync) === true, Z = l.activeRoutes, q = ip(x.location, x.matches, s, M, C, F?.relative), J = St(Z, q, s, false, l.branches), Y = hs(J, Z, q);
    if (Y.active && Y.matches && (J = Y.matches), !J) {
      rn(E, C, Qe(404, { pathname: q }), { flushSync: $ });
      return;
    }
    let { path: ne, submission: ee, error: se } = Yy(true, q, F);
    if (se) {
      rn(E, C, se, { flushSync: $ });
      return;
    }
    let ae = e6.getContext ? await e6.getContext() : new yr(), ye = (F && F.preventScrollReset) === true;
    if (ee && Ge(ee.formMethod)) {
      await M3(E, C, ne, J, ae, Y.active, $, ye, ee, F && F.defaultShouldRevalidate);
      return;
    }
    ar.set(E, { routeId: C, path: ne }), await P3(E, C, ne, J, ae, Y.active, $, ye, ee);
  }
  async function M3(E, C, M, F, $, Z, q, J, Y, ne) {
    Rd(), ar.delete(E);
    let ee = x.fetchers.get(E);
    tn(E, nR(Y, ee), { flushSync: q });
    let se = new AbortController(), ae = Ua(e6.history, M, se.signal, Y);
    if (Z) {
      let Te = await ps(F, new URL(ae.url).pathname, ae.signal, E);
      if (Te.type === "aborted") return;
      if (Te.type === "error") {
        rn(E, C, Te.error, { flushSync: q });
        return;
      } else if (Te.matches) F = Te.matches;
      else {
        rn(E, C, Qe(404, { pathname: M }), { flushSync: q });
        return;
      }
    }
    let ye = Va(F, M);
    if (!ye.route.action && !ye.route.lazy) {
      let Te = Qe(405, { method: Y.formMethod, pathname: M, routeId: C });
      rn(E, C, Te, { flushSync: q });
      return;
    }
    le.set(E, se);
    let Ee = Ye, et = ai(a, o, ae, M, F, ye, n, $), xe = await xo(ae, M, et, $, E), we = xe[ye.route.id];
    if (!we) {
      for (let Te of et) if (xe[Te.route.id]) {
        we = xe[Te.route.id];
        break;
      }
    }
    if (ae.signal.aborted) {
      le.get(E) === se && le.delete(E);
      return;
    }
    if (Xt.has(E)) {
      if (ii(we) || ot(we)) {
        tn(E, qr(void 0));
        return;
      }
    } else {
      if (ii(we)) if (le.delete(E), Ae > Ee) {
        tn(E, qr(void 0));
        return;
      } else return yt.add(E), tn(E, ml(Y)), bi(ae, we, false, { fetcherSubmission: Y, preventScrollReset: J });
      if (ot(we)) {
        rn(E, C, we.error);
        return;
      }
    }
    let Ut = x.navigation.location || x.location, Ht = Ua(e6.history, Ut, se.signal), bo = l.activeRoutes, Pn = x.navigation.state !== "idle" ? St(bo, x.navigation.location, s, false, l.branches) : x.matches;
    G(Pn, "Didn't find any matches after fetcher action");
    let sa = ++Ye;
    Er.set(E, sa);
    let { dsMatches: _n, revalidatingFetchers: Or } = qy(Ht, $, a, o, e6.history, x, Pn, Y, Ut, n, false, oe, _e, Xt, ar, yt, bo, s, e6.patchRoutesOnNavigation != null, l.branches, [ye.route.id, we], ne), Dd = ml(Y, we.data), An = new Map(x.fetchers);
    An.set(E, Dd), Or.filter((Te) => Te.key !== E).forEach((Te) => {
      let ki = Te.key, Zm = An.get(ki), j3 = ml(void 0, Zm ? Zm.data : void 0);
      An.set(ki, j3), nn(ki), Te.controller && le.set(ki, Te.controller);
    }), wt({ fetchers: An });
    let ms = () => Or.forEach((Te) => nn(Te.key));
    se.signal.addEventListener("abort", ms);
    let { loaderResults: gs, fetcherResults: vs } = await Hm(_n, Or, Ht, Ut, $);
    if (se.signal.aborted) return;
    se.signal.removeEventListener("abort", ms), Er.delete(E), le.delete(E), Or.forEach((Te) => le.delete(Te.key));
    let pe = x.fetchers.has(E), Bt = (Te) => {
      if (!pe) return Te;
      let ki = new Map(Te.fetchers);
      return ki.set(E, qr(we.data)), { ...Te, fetchers: ki };
    }, Ir = Uu(gs);
    if (Ir) return x = Bt(x), bi(Ht, Ir.result, false, { preventScrollReset: J });
    if (Ir = Uu(vs), Ir) return yt.add(Ir.key), x = Bt(x), bi(Ht, Ir.result, false, { preventScrollReset: J });
    let an = new Map(x.fetchers);
    pe && an.set(E, qr(we.data));
    let { loaderData: Qm, errors: Nd } = tw(x, Pn, gs, void 0, Or, vs, an);
    Wm(sa, an), x.navigation.state === "loading" && sa > Ae ? (G(S, "Expected pending action"), P && P.abort(), la(x.navigation.location, { matches: Pn, loaderData: Qm, errors: Nd, fetchers: an })) : (wt({ errors: Nd, loaderData: rw(x.loaderData, Qm, Pn, Nd), fetchers: an }), oe = false);
  }
  async function P3(E, C, M, F, $, Z, q, J, Y) {
    let ne = x.fetchers.get(E);
    tn(E, ml(Y, ne ? ne.data : void 0), { flushSync: q });
    let ee = new AbortController(), se = Ua(e6.history, M, ee.signal);
    if (Z) {
      let we = await ps(F, new URL(se.url).pathname, se.signal, E);
      if (we.type === "aborted") return;
      if (we.type === "error") {
        rn(E, C, we.error, { flushSync: q });
        return;
      } else if (we.matches) F = we.matches;
      else {
        rn(E, C, Qe(404, { pathname: M }), { flushSync: q });
        return;
      }
    }
    let ae = Va(F, M);
    le.set(E, ee);
    let ye = Ye, Ee = ai(a, o, se, M, F, ae, n, $), et = await xo(se, M, Ee, $, E), xe = et[ae.route.id];
    if (!xe) {
      for (let we of F) if (et[we.route.id]) {
        xe = et[we.route.id];
        break;
      }
    }
    if (le.get(E) === ee && le.delete(E), !se.signal.aborted) {
      if (Xt.has(E)) {
        tn(E, qr(void 0));
        return;
      }
      if (ii(xe)) if (Ae > ye) {
        tn(E, qr(void 0));
        return;
      } else {
        yt.add(E), await bi(se, xe, false, { preventScrollReset: J });
        return;
      }
      if (ot(xe)) {
        rn(E, C, xe.error);
        return;
      }
      tn(E, qr(xe.data));
    }
  }
  async function bi(E, C, M, { submission: F, fetcherSubmission: $, preventScrollReset: Z, replace: q } = {}) {
    M || (N?.resolve(), N = null), C.response.headers.has("X-Remix-Revalidate") && (oe = true);
    let J = C.response.headers.get("Location");
    G(J, "Expected a Location header on the redirect Response");
    let Y = J, ne = new URL(E.url);
    J = Jy(J, ne, s, e6.history), ji(Y, J, ne, "allow-explicit");
    let ee = wn(x.location, J, { _isRedirect: true });
    if (r) {
      let xe = false;
      if (C.response.headers.has("X-Remix-Reload-Document")) xe = true;
      else if (wp(J)) {
        let we = xw(t, J, true);
        xe = we.origin !== t.location.origin || Ze(we.pathname, s) == null;
      }
      if (xe) {
        q ? t.location.replace(J) : t.location.assign(J);
        return;
      }
    }
    P = null;
    let se = q === true || C.response.headers.has("X-Remix-Replace") ? "REPLACE" : "PUSH", { formMethod: ae, formAction: ye, formEncType: Ee } = x.navigation;
    !F && !$ && ae && ye && Ee && (F = iw(x.navigation));
    let et = F || $;
    if (VE.has(C.response.status) && et && Ge(et.formMethod)) await xi(se, ee, { submission: { ...et, formAction: J }, preventScrollReset: Z || A, enableViewTransition: M ? _ : void 0 });
    else {
      let xe = Zh(ee, [], se, F);
      await xi(se, ee, { overrideNavigation: xe, fetcherSubmission: $, preventScrollReset: Z || A, enableViewTransition: M ? _ : void 0 });
    }
  }
  async function xo(E, C, M, F, $) {
    let Z, q = {};
    try {
      Z = await Yw(u, E, C, M, $, F, false);
    } catch (J) {
      return M.filter((Y) => Y.shouldLoad).forEach((Y) => {
        q[Y.route.id] = { type: "error", error: J };
      }), q;
    }
    if (E.signal.aborted) return q;
    if (!Ge(E.method)) for (let J of M) {
      if (Z[J.route.id]?.type === "error") break;
      !Z.hasOwnProperty(J.route.id) && !x.loaderData.hasOwnProperty(J.route.id) && (!x.errors || !x.errors.hasOwnProperty(J.route.id)) && J.shouldCallHandler() && (Z[J.route.id] = { type: "error", result: new Error(`No result returned from dataStrategy for route ${J.route.id}`) });
    }
    for (let [J, Y] of Object.entries(Z)) if (e2(Y)) {
      let ne = Y.result;
      q[J] = { type: "redirect", response: Kw(ne, E, J, M, s) };
    } else q[J] = await Gw(Y);
    return q;
  }
  async function Hm(E, C, M, F, $) {
    let Z = xo(M, F, E, $, null), q = Promise.all(C.map(async (ne) => {
      if (ne.matches && ne.match && ne.request && ne.controller) {
        let se = (await xo(ne.request, ne.path, ne.matches, $, ne.key))[ne.match.route.id];
        return { [ne.key]: se };
      } else return Promise.resolve({ [ne.key]: { type: "error", error: Qe(404, { pathname: ne.path }) } });
    })), J = await Z, Y = (await q).reduce((ne, ee) => Object.assign(ne, ee), {});
    return { loaderResults: J, fetcherResults: Y };
  }
  function Rd() {
    oe = true, ar.forEach((E, C) => {
      le.has(C) && _e.add(C), nn(C);
    });
  }
  function tn(E, C, M = {}) {
    let F = new Map(x.fetchers);
    F.set(E, C), wt({ fetchers: F }, { flushSync: (M && M.flushSync) === true });
  }
  function rn(E, C, M, F = {}) {
    let $ = vr(x.matches, C), Z = new Map(x.fetchers);
    Sd(Z, E), wt({ errors: { [$.route.id]: M }, fetchers: Z }, { flushSync: (F && F.flushSync) === true });
  }
  function _3(E) {
    return or.set(E, (or.get(E) || 0) + 1), Xt.has(E) && Xt.delete(E), x.fetchers.get(E) || Dl;
  }
  function A3(E, C) {
    nn(E, C?.reason), tn(E, qr(null));
  }
  function Sd(E, C) {
    let M = x.fetchers.get(C);
    le.has(C) && !(M && M.state === "loading" && Er.has(C)) && nn(C), ar.delete(C), Er.delete(C), yt.delete(C), Xt.delete(C), _e.delete(C), E.delete(C);
  }
  function T3(E) {
    let C = (or.get(E) || 0) - 1;
    C <= 0 ? (or.delete(E), Xt.add(E)) : or.set(E, C), wt({ fetchers: new Map(x.fetchers) });
  }
  function nn(E, C) {
    let M = le.get(E);
    M && (M.abort(C), le.delete(E));
  }
  function Bm(E, C) {
    for (let M of E) {
      let F = C.get(M);
      G(F, `Expected fetcher: ${M}`);
      let $ = qr(F.data);
      C.set(M, $);
    }
  }
  function Vm(E) {
    let C = [], M = false;
    for (let F of yt) {
      let $ = E.get(F);
      G($, `Expected fetcher: ${F}`), $.state === "loading" && (yt.delete(F), C.push(F), M = true);
    }
    return Bm(C, E), M;
  }
  function Wm(E, C) {
    let M = [];
    for (let [F, $] of Er) if ($ < E) {
      let Z = C.get(F);
      G(Z, `Expected fetcher: ${F}`), Z.state === "loading" && (nn(F), Er.delete(F), M.push(F));
    }
    return Bm(M, C), M.length > 0;
  }
  function F3(E, C) {
    let M = x.blockers.get(E) || gn;
    return wi.get(E) !== C && wi.set(E, C), M;
  }
  function Ym(E) {
    x.blockers.delete(E), wi.delete(E);
  }
  function fs(E, C) {
    let M = x.blockers.get(E) || gn;
    G(M.state === "unblocked" && C.state === "blocked" || M.state === "blocked" && C.state === "blocked" || M.state === "blocked" && C.state === "proceeding" || M.state === "blocked" && C.state === "unblocked" || M.state === "proceeding" && C.state === "unblocked", `Invalid blocker state transition: ${M.state} -> ${C.state}`);
    let F = new Map(x.blockers);
    F.set(E, C), wt({ blockers: F });
  }
  function qm({ currentLocation: E, nextLocation: C, historyAction: M }) {
    if (wi.size === 0) return;
    wi.size > 1 && Re(false, "A router only supports one blocker at a time");
    let F = Array.from(wi.entries()), [$, Z] = F[F.length - 1], q = x.blockers.get($);
    if (!(q && q.state === "proceeding") && Z({ currentLocation: E, nextLocation: C, historyAction: M })) return $;
  }
  function Cd(E) {
    let C = Qe(404, { pathname: E }), M = l.activeRoutes, { matches: F, route: $ } = Ha(M);
    return { notFoundMatches: F, route: $, error: C };
  }
  function $3(E, C, M) {
    if (v = E, g = C, y = M || null, !m && x.navigation === Ba) {
      m = true;
      let F = Km(x.location, x.matches);
      F != null && wt({ restoreScrollPosition: F });
    }
    return () => {
      v = null, g = null, y = null;
    };
  }
  function Gm(E, C) {
    return y && y(E, C.map((F) => bw(F, x.loaderData))) || E.key;
  }
  function z3(E, C) {
    if (v && g) {
      let M = Gm(E, C);
      v[M] = g();
    }
  }
  function Km(E, C) {
    if (v) {
      let M = Gm(E, C), F = v[M];
      if (typeof F == "number") return F;
    }
    return null;
  }
  function hs(E, C, M) {
    if (e6.patchRoutesOnNavigation) {
      let F = l.branches;
      if (E) {
        if (Object.keys(E[0].params).length > 0) return { active: true, matches: St(C, M, s, true, F) };
      } else return { active: true, matches: St(C, M, s, true, F) || [] };
    }
    return { active: false, matches: null };
  }
  async function ps(E, C, M, F) {
    if (!e6.patchRoutesOnNavigation) return { type: "success", matches: E };
    let $ = E;
    for (; ; ) {
      let Z = o;
      try {
        await e6.patchRoutesOnNavigation({ signal: M, path: C, matches: $, fetcherKey: F, patch: (ne, ee) => {
          M.aborted || Gy(ne, ee, l, Z, a, false);
        } });
      } catch (ne) {
        return { type: "error", error: ne, partialMatches: $ };
      }
      if (M.aborted) return { type: "aborted" };
      let q = l.branches, J = St(l.activeRoutes, C, s, false, q), Y = null;
      if (J) {
        if (Object.keys(J[0].params).length === 0) return { type: "success", matches: J };
        if (Y = St(l.activeRoutes, C, s, true, q), !(Y && $.length < Y.length && Xm($, Y.slice(0, $.length)))) return { type: "success", matches: J };
      }
      if (Y || (Y = St(l.activeRoutes, C, s, true, q)), !Y || Xm($, Y)) return { type: "success", matches: null };
      $ = Y;
    }
  }
  function Xm(E, C) {
    return E.length === C.length && E.every((M, F) => M.route.id === C[F].route.id);
  }
  function O3(E) {
    o = {}, l.setHmrRoutes(xn(E, a, void 0, o));
  }
  function I3(E, C, M = false) {
    Gy(E, C, l, o, a, M), l.hasHMRRoutes || wt({});
  }
  return D = { get basename() {
    return s;
  }, get future() {
    return c;
  }, get state() {
    return x;
  }, get routes() {
    return l.stableRoutes;
  }, get branches() {
    return l.branches;
  }, get manifest() {
    return o;
  }, get window() {
    return t;
  }, initialize: k3, subscribe: R3, enableScrollRestoration: $3, navigate: jm, fetch: L3, revalidate: S3, createHref: (E) => e6.history.createHref(E), createURL: (E) => e6.history.createURL(E), encodeLocation: (E) => e6.history.encodeLocation(E), getFetcher: _3, resetFetcher: A3, deleteFetcher: T3, dispose: E3, getBlocker: F3, deleteBlocker: Ym, patchRoutes: I3, _internalFetchControllers: le, _internalSetRoutes: O3, _internalSetStateDoNotUseOrYouWillBreakYourApp(E) {
    wt(E);
  } }, e6.instrumentations && (D = zE(D, e6.instrumentations.map((E) => E.router).filter(Boolean))), D;
}
function Rp(e6, t) {
  G(e6.length > 0, "You must provide a non-empty routes array to createStaticHandler");
  let r = {}, n = (t ? t.basename : null) || "/", i = t?.mapRouteProperties || zw, a = i, o = { ...t?.future };
  if (t?.instrumentations) {
    let y = t.instrumentations;
    a = (g) => ({ ...i(g), ...Mw(y.map((m) => m.route).filter(Boolean), g) });
  }
  let l = xn(e6, a, void 0, r), s = wl(l);
  async function u(y, { requestContext: g, filterMatchesToLoad: m, skipLoaderErrorBubbling: h, skipRevalidation: w, dataStrategy: b, generateMiddlewareResponse: k, normalizePath: L } = {}) {
    let D = L || Wy, x = y.method, S = wn("", D(y), null, "default"), N = St(l, S, n, false, s);
    if (g = g ?? new yr(), !sp(x) && x !== "HEAD") {
      let P = Qe(405, { method: x }), { matches: _, route: I } = Ha(l), re = { basename: n, location: S, matches: _, loaderData: {}, actionData: null, errors: { [I.id]: P }, statusCode: P.status, loaderHeaders: {}, actionHeaders: {} };
      return k ? k(() => Promise.resolve(re)) : re;
    } else if (!N) {
      let P = Qe(404, { pathname: S.pathname }), { matches: _, route: I } = Ha(l), re = { basename: n, location: S, matches: _, loaderData: {}, actionData: null, errors: { [I.id]: P }, statusCode: P.status, loaderHeaders: {}, actionHeaders: {} };
      return k ? k(() => Promise.resolve(re)) : re;
    }
    if (k) {
      G(g instanceof yr, "When using middleware in `staticHandler.query()`, any provided `requestContext` must be an instance of `RouterContextProvider`");
      try {
        await Qy(N, r, a);
        let P, _ = await Zy({ request: y, url: Zu(y, S), pattern: vn(N), matches: N, params: N[0].params, context: g }, async () => await k(async (re, Q = {}) => {
          let oe = await d(re, S, N, g, b || null, h === true, null, "filterMatchesToLoad" in Q ? Q.filterMatchesToLoad ?? null : m ?? null, w === true);
          return $e(oe) ? oe : (P = { location: S, basename: n, ...oe }, P);
        }), async (I, re) => {
          if (Ga(I)) return I;
          if ($e(I)) try {
            I = new lt(I.status, I.statusText, await qw(I));
          } catch (Q) {
            I = Q;
          }
          if (yn(I) && (I = Zw(I)), P) {
            re in P.loaderData && (P.loaderData[re] = void 0);
            let Q = Sp(l, P, I, h ? re : vr(N, re).route.id);
            return k(() => Promise.resolve(Q));
          } else {
            let Q = h ? re : vr(N, N.find((_e) => _e.route.id === re || _e.route.loader)?.route.id || re).route.id, oe = { matches: N, location: S, basename: n, loaderData: {}, actionData: null, errors: { [Q]: I }, statusCode: Be(I) ? I.status : 500, actionHeaders: {}, loaderHeaders: {} };
            return k(() => Promise.resolve(oe));
          }
        });
        return G($e(_), "Expected a response in query()"), _;
      } catch (P) {
        if ($e(P)) return P;
        throw P;
      }
    }
    let A = await d(y, S, N, g, b || null, h === true, null, m || null, w === true);
    return $e(A) ? A : { location: S, basename: n, ...A };
  }
  async function c(y, { routeId: g, requestContext: m, dataStrategy: h, generateMiddlewareResponse: w, normalizePath: b } = {}) {
    let k = b || Wy, L = y.method, D = wn("", k(y), null, "default"), x = St(l, D, n, false, s);
    if (m = m ?? new yr(), !sp(L) && L !== "HEAD" && L !== "OPTIONS") throw Qe(405, { method: L });
    if (!x) throw Qe(404, { pathname: D.pathname });
    let S = g ? x.find((P) => P.route.id === g) : Va(x, D);
    if (g && !S) throw Qe(403, { pathname: D.pathname, routeId: g });
    if (!S) throw Qe(404, { pathname: D.pathname });
    if (w) return G(m instanceof yr, "When using middleware in `staticHandler.queryRoute()`, any provided `requestContext` must be an instance of `RouterContextProvider`"), await Qy(x, r, a), await Zy({ request: y, url: Zu(y, D), pattern: vn(x), matches: x, params: x[0].params, context: m }, async () => await w(async (I) => {
      let re = await d(I, D, x, m, h || null, false, S, null, false), Q = A(re);
      return $e(Q) ? Q : typeof Q == "string" ? new Response(Q) : Response.json(Q);
    }), (_) => {
      if (yn(_)) return Promise.resolve(lp(_));
      if ($e(_)) return Promise.resolve(_);
      throw _;
    });
    let N = await d(y, D, x, m, h || null, false, S, null, false);
    return A(N);
    function A(P) {
      if ($e(P)) return P;
      let _ = P.errors ? Object.values(P.errors)[0] : void 0;
      if (_ !== void 0) throw _;
      if (P.actionData) return Object.values(P.actionData)[0];
      if (P.loaderData) return Object.values(P.loaderData)[0];
    }
  }
  async function d(y, g, m, h, w, b, k, L, D) {
    G(y.signal, "query()/queryRoute() requests must contain an AbortController signal");
    try {
      if (Ge(y.method)) return await f(y, g, m, k || Va(m, g), h, w, b, k != null, L, D);
      let x = await p(y, g, m, h, w, b, k, L);
      return $e(x) ? x : { ...x, actionData: null, actionHeaders: {} };
    } catch (x) {
      if (Jw(x) && $e(x.result)) {
        if (x.type === "error") throw x.result;
        return x.result;
      }
      if (Ga(x)) return x;
      throw x;
    }
  }
  async function f(y, g, m, h, w, b, k, L, D, x) {
    let S;
    if (!h.route.action && !h.route.lazy) {
      let P = Qe(405, { method: y.method, pathname: new URL(y.url).pathname, routeId: h.route.id });
      if (L) throw P;
      S = { type: "error", error: P };
    } else {
      let P = ai(a, r, y, g, m, h, [], w);
      S = (await v(y, g, P, L, w, b))[h.route.id], y.signal.aborted && Vy(y, L);
    }
    if (ii(S)) throw new Response(null, { status: S.response.status, headers: { Location: S.response.headers.get("Location") } });
    if (L) {
      if (ot(S)) throw S.error;
      return { matches: [h], loaderData: {}, actionData: { [h.route.id]: S.data }, errors: null, statusCode: 200, loaderHeaders: {}, actionHeaders: {} };
    }
    if (x) if (ot(S)) {
      let P = k ? h : vr(m, h.route.id);
      return { statusCode: Be(S.error) ? S.error.status : S.statusCode != null ? S.statusCode : 500, actionData: null, actionHeaders: { ...S.headers ? { [h.route.id]: S.headers } : {} }, matches: m, loaderData: {}, errors: { [P.route.id]: S.error }, loaderHeaders: {} };
    } else return { actionData: { [h.route.id]: S.data }, actionHeaders: S.headers ? { [h.route.id]: S.headers } : {}, matches: m, loaderData: {}, errors: null, statusCode: S.statusCode || 200, loaderHeaders: {} };
    let N = new Request(y.url, { headers: y.headers, redirect: y.redirect, signal: y.signal });
    if (ot(S)) {
      let P = k ? h : vr(m, h.route.id);
      return { ...await p(N, g, m, w, b, k, null, D, [P.route.id, S]), statusCode: Be(S.error) ? S.error.status : S.statusCode != null ? S.statusCode : 500, actionData: null, actionHeaders: { ...S.headers ? { [h.route.id]: S.headers } : {} } };
    }
    return { ...await p(N, g, m, w, b, k, null, D), actionData: { [h.route.id]: S.data }, ...S.statusCode ? { statusCode: S.statusCode } : {}, actionHeaders: S.headers ? { [h.route.id]: S.headers } : {} };
  }
  async function p(y, g, m, h, w, b, k, L, D) {
    let x = k != null;
    if (x && !k?.route.loader && !k?.route.lazy) throw Qe(400, { method: y.method, pathname: new URL(y.url).pathname, routeId: k?.route.id });
    let S;
    if (k) S = ai(a, r, y, g, m, k, [], h);
    else {
      let P = D && ot(D[1]) ? m.findIndex((I) => I.route.id === D[0]) - 1 : void 0, _ = vn(m);
      S = m.map((I, re) => P != null && re > P ? bl(a, r, y, g, _, I, [], h, false) : bl(a, r, y, g, _, I, [], h, (I.route.loader || I.route.lazy) != null && (!L || L(I))));
    }
    if (!w && !S.some((P) => P.shouldLoad)) return { matches: m, loaderData: {}, errors: D && ot(D[1]) ? { [D[0]]: D[1].error } : null, statusCode: 200, loaderHeaders: {} };
    let N = await v(y, g, S, x, h, w);
    return y.signal.aborted && Vy(y, x), { ...Xw(m, N, D, true, b), matches: m };
  }
  async function v(y, g, m, h, w, b) {
    let k = await Yw(b || ap, y, g, m, null, w, true), L = {};
    return await Promise.all(m.map(async (D) => {
      if (!(D.route.id in k)) return;
      let x = k[D.route.id];
      if (e2(x)) {
        let S = x.result;
        throw Kw(S, y, D.route.id, m, n);
      }
      if (h) {
        if ($e(x.result)) throw x;
        if (yn(x.result)) throw lp(x.result);
      }
      L[D.route.id] = await Gw(x);
    })), L;
  }
  return { dataRoutes: l, _internalRouteBranches: s, query: u, queryRoute: c };
}
function Sp(e6, t, r, n) {
  let i = n || t._deepestRenderedBoundaryId || e6[0].id;
  return { ...t, statusCode: Be(r) ? r.status : 500, errors: { [i]: r } };
}
function Vy(e6, t) {
  if (e6.signal.reason !== void 0) throw e6.signal.reason;
  let r = t ? "queryRoute" : "query";
  throw new Error(`${r}() call aborted without an \`AbortSignal.reason\`: ${e6.method} ${e6.url}`);
}
function YE(e6) {
  return e6 != null && ("formData" in e6 && e6.formData != null || "body" in e6 && e6.body !== void 0);
}
function Wy(e6) {
  let t = new URL(e6.url);
  return { pathname: t.pathname, search: t.search, hash: t.hash };
}
function ip(e6, t, r, n, i, a) {
  let o, l;
  if (i) {
    o = [];
    for (let u of t) if (o.push(u), u.route.id === i) {
      l = u;
      break;
    }
  } else o = t, l = t[t.length - 1];
  let s = Cl(n || ".", oc(o), Ze(e6.pathname, r) || e6.pathname, a === "path");
  if (n == null && (s.search = e6.search, s.hash = e6.hash), (n == null || n === "" || n === ".") && l) {
    let u = Np(s.search);
    if (l.route.index && !u) s.search = s.search ? s.search.replace(/^\?/, "?index&") : "?index";
    else if (!l.route.index && u) {
      let c = new URLSearchParams(s.search), d = c.getAll("index");
      c.delete("index"), d.filter((p) => p).forEach((p) => c.append("index", p));
      let f = c.toString();
      s.search = f ? `?${f}` : "";
    }
  }
  return r !== "/" && (s.pathname = _E({ basename: r, pathname: s.pathname })), He(s);
}
function Yy(e6, t, r) {
  if (!r || !YE(r)) return { path: t };
  if (r.formMethod && !sp(r.formMethod)) return { path: t, error: Qe(405, { method: r.formMethod }) };
  let n = () => ({ path: t, error: Qe(400, { type: "invalid-body" }) }), a = (r.formMethod || "get").toUpperCase(), o = Qw(t);
  if (r.body !== void 0) {
    if (r.formEncType === "text/plain") {
      if (!Ge(a)) return n();
      let d = typeof r.body == "string" ? r.body : r.body instanceof FormData || r.body instanceof URLSearchParams ? Array.from(r.body.entries()).reduce((f, [p, v]) => `${f}${p}=${v}
`, "") : String(r.body);
      return { path: t, submission: { formMethod: a, formAction: o, formEncType: r.formEncType, formData: void 0, json: void 0, text: d } };
    } else if (r.formEncType === "application/json") {
      if (!Ge(a)) return n();
      try {
        let d = typeof r.body == "string" ? JSON.parse(r.body) : r.body;
        return { path: t, submission: { formMethod: a, formAction: o, formEncType: r.formEncType, formData: void 0, json: d, text: void 0 } };
      } catch {
        return n();
      }
    }
  }
  G(typeof FormData == "function", "FormData is not available in this environment");
  let l, s;
  if (r.formData) l = op(r.formData), s = r.formData;
  else if (r.body instanceof FormData) l = op(r.body), s = r.body;
  else if (r.body instanceof URLSearchParams) l = r.body, s = ew(l);
  else if (r.body == null) l = new URLSearchParams(), s = new FormData();
  else try {
    l = new URLSearchParams(r.body), s = ew(l);
  } catch {
    return n();
  }
  let u = { formMethod: a, formAction: o, formEncType: r && r.formEncType || "application/x-www-form-urlencoded", formData: s, json: void 0, text: void 0 };
  if (Ge(u.formMethod)) return { path: t, submission: u };
  let c = Dt(t);
  return e6 && c.search && Np(c.search) && l.append("index", ""), c.search = `?${l}`, { path: He(c), submission: u };
}
function qy(e6, t, r, n, i, a, o, l, s, u, c, d, f, p, v, y, g, m, h, w, b, k) {
  let L = b ? ot(b[1]) ? b[1].error : b[1].data : void 0, D = i.createURL(a.location), x = i.createURL(s), S;
  if (c && a.errors) {
    let Q = Object.keys(a.errors)[0];
    S = o.findIndex((oe) => oe.route.id === Q);
  } else if (b && ot(b[1])) {
    let Q = b[0];
    S = o.findIndex((oe) => oe.route.id === Q) - 1;
  }
  let N = b ? b[1].statusCode : void 0, A = N && N >= 400, P = { currentUrl: D, currentParams: a.matches[0]?.params || {}, nextUrl: x, nextParams: o[0].params, ...l, actionResult: L, actionStatus: N }, _ = vn(o), I = o.map((Q, oe) => {
    let { route: _e } = Q, le = null;
    if (S != null && oe > S) le = false;
    else if (_e.lazy) le = true;
    else if (!Cp(_e)) le = false;
    else if (c) {
      let { shouldLoad: yt } = jw(_e, a.loaderData, a.errors);
      le = yt;
    } else qE(a.loaderData, a.matches[oe], Q) && (le = true);
    if (le !== null) return bl(r, n, e6, s, _, Q, u, t, le);
    let Ye = false;
    typeof k == "boolean" ? Ye = k : A ? Ye = false : (d || D.pathname + D.search === x.pathname + x.search || D.search !== x.search || GE(a.matches[oe], Q)) && (Ye = true);
    let Ae = { ...P, defaultShouldRevalidate: Ye }, Er = xl(Q, Ae);
    return bl(r, n, e6, s, _, Q, u, t, Er, Ae, k);
  }), re = [];
  return v.forEach((Q, oe) => {
    if (c || !o.some((or) => or.route.id === Q.routeId) || p.has(oe)) return;
    let _e = a.fetchers.get(oe), le = _e && _e.state !== "idle" && _e.data === void 0, Ye = St(g, Q.path, m ?? "/", false, w);
    if (!Ye) {
      if (h && le) return;
      re.push({ key: oe, routeId: Q.routeId, path: Q.path, matches: null, match: null, request: null, controller: null });
      return;
    }
    if (y.has(oe)) return;
    let Ae = Va(Ye, Q.path), Er = new AbortController(), yt = Ua(i, Q.path, Er.signal), ar = null;
    if (f.has(oe)) f.delete(oe), ar = ai(r, n, yt, Q.path, Ye, Ae, u, t);
    else if (le) d && (ar = ai(r, n, yt, Q.path, Ye, Ae, u, t));
    else {
      let or;
      typeof k == "boolean" ? or = k : A ? or = false : or = d;
      let Xt = { ...P, defaultShouldRevalidate: or };
      xl(Ae, Xt) && (ar = ai(r, n, yt, Q.path, Ye, Ae, u, t, Xt));
    }
    ar && re.push({ key: oe, routeId: Q.routeId, path: Q.path, matches: ar, match: Ae, request: yt, controller: Er });
  }), { dsMatches: I, revalidatingFetchers: re };
}
function Cp(e6) {
  return e6.loader != null || e6.middleware != null && e6.middleware.length > 0;
}
function jw(e6, t, r) {
  if (e6.lazy) return { shouldLoad: true, renderFallback: true };
  if (!Cp(e6)) return { shouldLoad: false, renderFallback: false };
  let n = t != null && e6.id in t, i = r != null && r[e6.id] !== void 0;
  if (!n && i) return { shouldLoad: false, renderFallback: false };
  if (typeof e6.loader == "function" && e6.loader.hydrate === true) return { shouldLoad: true, renderFallback: !n };
  let a = !n && !i;
  return { shouldLoad: a, renderFallback: a };
}
function qE(e6, t, r) {
  let n = !t || r.route.id !== t.route.id, i = !e6.hasOwnProperty(r.route.id);
  return n || i;
}
function GE(e6, t) {
  let r = e6.route.path;
  return e6.pathname !== t.pathname || r != null && r.endsWith("*") && e6.params["*"] !== t.params["*"];
}
function xl(e6, t) {
  if (e6.route.shouldRevalidate) {
    let r = e6.route.shouldRevalidate(t);
    if (typeof r == "boolean") return r;
  }
  return t.defaultShouldRevalidate;
}
function Gy(e6, t, r, n, i, a) {
  let o;
  if (e6) {
    let u = n[e6];
    G(u, `No route found to patch children into: routeId = ${e6}`), u.children || (u.children = []), o = u.children;
  } else o = r.activeRoutes;
  let l = [], s = [];
  if (t.forEach((u) => {
    let c = o.find((d) => Uw(u, d));
    c ? s.push({ existingRoute: c, newRoute: u }) : l.push(u);
  }), l.length > 0) {
    let u = xn(l, i, [e6 || "_", "patch", String(o?.length || "0")], n);
    o.push(...u);
  }
  if (a && s.length > 0) for (let u = 0; u < s.length; u++) {
    let { existingRoute: c, newRoute: d } = s[u], f = c, [p] = xn([d], i, [], {}, true);
    Object.assign(f, { element: p.element ? p.element : f.element, errorElement: p.errorElement ? p.errorElement : f.errorElement, hydrateFallbackElement: p.hydrateFallbackElement ? p.hydrateFallbackElement : f.hydrateFallbackElement });
  }
  r.hasHMRRoutes || r.setRoutes([...r.activeRoutes]);
}
function Uw(e6, t) {
  return "id" in e6 && "id" in t && e6.id === t.id ? true : e6.index === t.index && e6.path === t.path && e6.caseSensitive === t.caseSensitive ? (!e6.children || e6.children.length === 0) && (!t.children || t.children.length === 0) ? true : e6.children?.every((r, n) => t.children?.some((i) => Uw(r, i))) ?? false : false;
}
var Ky = /* @__PURE__ */ new WeakMap();
var Dp = ({ key: e6, route: t, manifest: r, mapRouteProperties: n }) => {
  let i = r[t.id];
  if (G(i, "No route found in manifest"), !i.lazy || typeof i.lazy != "object") return;
  let a = i.lazy[e6];
  if (!a) return;
  let o = Ky.get(i);
  o || (o = {}, Ky.set(i, o));
  let l = o[e6];
  if (l) return l;
  let s = (async () => {
    let u = yE(e6), d = i[e6] !== void 0 && e6 !== "hasErrorBoundary";
    if (u) Re(!u, "Route property " + e6 + " is not a supported lazy route property. This property will be ignored."), o[e6] = Promise.resolve();
    else if (d) Re(false, `Route "${i.id}" has a static property "${e6}" defined. The lazy property will be ignored.`);
    else {
      let f = await a();
      f != null && (Object.assign(i, { [e6]: f }), Object.assign(i, n(i)));
    }
    typeof i.lazy == "object" && (i.lazy[e6] = void 0, Object.values(i.lazy).every((f) => f === void 0) && (i.lazy = void 0));
  })();
  return o[e6] = s, s;
};
var Xy = /* @__PURE__ */ new WeakMap();
function KE(e6, t, r, n, i) {
  let a = r[e6.id];
  if (G(a, "No route found in manifest"), !e6.lazy) return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof e6.lazy == "function") {
    let c = Xy.get(a);
    if (c) return { lazyRoutePromise: c, lazyHandlerPromise: c };
    let d = (async () => {
      G(typeof e6.lazy == "function", "No lazy route function found");
      let f = await e6.lazy(), p = {};
      for (let v in f) {
        let y = f[v];
        if (y === void 0) continue;
        let g = xE(v), h = a[v] !== void 0 && v !== "hasErrorBoundary";
        g ? Re(!g, "Route property " + v + " is not a supported property to be returned from a lazy route function. This property will be ignored.") : h ? Re(!h, `Route "${a.id}" has a static property "${v}" defined but its lazy function is also returning a value for this property. The lazy route property "${v}" will be ignored.`) : p[v] = y;
      }
      Object.assign(a, p), Object.assign(a, { ...n(a), lazy: void 0 });
    })();
    return Xy.set(a, d), d.catch(() => {
    }), { lazyRoutePromise: d, lazyHandlerPromise: d };
  }
  let o = Object.keys(e6.lazy), l = [], s;
  for (let c of o) {
    if (i && i.includes(c)) continue;
    let d = Dp({ key: c, route: e6, manifest: r, mapRouteProperties: n });
    d && (l.push(d), c === t && (s = d));
  }
  let u = l.length > 0 ? Promise.all(l).then(() => {
  }) : void 0;
  return u?.catch(() => {
  }), s?.catch(() => {
  }), { lazyRoutePromise: u, lazyHandlerPromise: s };
}
function XE(e6) {
  return e6 !== void 0;
}
function Qy(e6, t, r) {
  let n = e6.map(({ route: i }) => {
    if (!(typeof i.lazy != "object" || !i.lazy.middleware)) return Dp({ key: "middleware", route: i, manifest: t, mapRouteProperties: r });
  }).filter(XE);
  return n.length > 0 ? Promise.all(n) : void 0;
}
async function ap(e6) {
  let t = e6.matches.filter((i) => i.shouldLoad), r = {};
  return (await Promise.all(t.map((i) => i.resolve()))).forEach((i, a) => {
    r[t[a].route.id] = i;
  }), r;
}
async function QE(e6) {
  return e6.matches.some((t) => t.route.middleware) ? Hw(e6, () => ap(e6)) : ap(e6);
}
function Zy(e6, t, r) {
  return Bw(e6, t, n, $e, r);
  function n(i) {
    return yn(i) ? lp(i) : i;
  }
}
function Hw(e6, t) {
  return Bw(e6, t, (n) => {
    if (Ga(n)) throw n;
    return n;
  }, tR, r);
  function r(n, i, a) {
    if (a) return Promise.resolve(Object.assign(a.value, { [i]: { type: "error", result: n } }));
    {
      let { matches: o } = e6, l = Math.min(Math.max(o.findIndex((u) => u.route.id === i), 0), Math.max(o.findIndex((u) => u.shouldCallHandler()), 0)), s = vr(o, o[l].route.id).route.id;
      return Promise.resolve({ [s]: { type: "error", result: n } });
    }
  }
}
async function Bw(e6, t, r, n, i) {
  let { matches: a, ...o } = e6, l = a.flatMap((u) => u.route.middleware ? u.route.middleware.map((c) => [u.route.id, c]) : []);
  return await Vw(o, l, t, r, n, i);
}
async function Vw(e6, t, r, n, i, a, o = 0) {
  let { request: l } = e6;
  if (l.signal.aborted) throw l.signal.reason ?? new Error(`Request aborted: ${l.method} ${l.url}`);
  let s = t[o];
  if (!s) return await r();
  let [u, c] = s, d, f = async () => {
    if (d) throw new Error("You may only call `next()` once per middleware");
    try {
      return d = { value: await Vw(e6, t, r, n, i, a, o + 1) }, d.value;
    } catch (p) {
      return d = { value: await a(p, u, d) }, d.value;
    }
  };
  try {
    let p = await c(e6, f), v = p != null ? n(p) : void 0;
    return i(v) ? v : d ? v ?? d.value : (d = { value: await f() }, d.value);
  } catch (p) {
    return await a(p, u, d);
  }
}
function Ww(e6, t, r, n, i) {
  let a = Dp({ key: "middleware", route: n.route, manifest: t, mapRouteProperties: e6 }), o = KE(n.route, Ge(r.method) ? "action" : "loader", t, e6, i);
  return { middleware: a, route: o.lazyRoutePromise, handler: o.lazyHandlerPromise };
}
function bl(e6, t, r, n, i, a, o, l, s, u = null, c) {
  let d = false, f = Ww(e6, t, r, a, o);
  return { ...a, _lazyPromises: f, shouldLoad: s, shouldRevalidateArgs: u, shouldCallHandler(p) {
    return d = true, u ? typeof c == "boolean" ? xl(a, { ...u, defaultShouldRevalidate: c }) : typeof p == "boolean" ? xl(a, { ...u, defaultShouldRevalidate: p }) : xl(a, u) : s;
  }, resolve(p) {
    let { lazy: v, loader: y, middleware: g } = a.route, m = d || s || p && !Ge(r.method) && (v || y), h = g && g.length > 0 && !y && !v;
    return m && (Ge(r.method) || !h) ? ZE({ request: r, path: n, pattern: i, match: a, lazyHandlerPromise: f?.handler, lazyRoutePromise: f?.route, handlerOverride: p, scopedContext: l }) : Promise.resolve({ type: "data", result: void 0 });
  } };
}
function ai(e6, t, r, n, i, a, o, l, s = null) {
  return i.map((u) => u.route.id !== a.route.id ? { ...u, shouldLoad: false, shouldRevalidateArgs: s, shouldCallHandler: () => false, _lazyPromises: Ww(e6, t, r, u, o), resolve: () => Promise.resolve({ type: "data", result: void 0 }) } : bl(e6, t, r, n, vn(i), u, o, l, true, s));
}
async function Yw(e6, t, r, n, i, a, o) {
  n.some((c) => c._lazyPromises?.middleware) && await Promise.all(n.map((c) => c._lazyPromises?.middleware));
  let l = { request: t, url: Zu(t, r), pattern: vn(n), params: n[0].params, context: a, matches: n }, u = await e6({ ...l, fetcherKey: i, runClientMiddleware: o ? () => {
    throw new Error("You cannot call `runClientMiddleware()` from a static handler `dataStrategy`. Middleware is run outside of `dataStrategy` during SSR in order to bubble up the Response.  You can enable middleware via the `respond` API in `query`/`queryRoute`");
  } : (c) => {
    let d = l;
    return Hw(d, () => c({ ...d, fetcherKey: i, runClientMiddleware: () => {
      throw new Error("Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler");
    } }));
  } });
  try {
    await Promise.all(n.flatMap((c) => [c._lazyPromises?.handler, c._lazyPromises?.route]));
  } catch {
  }
  return u;
}
async function ZE({ request: e6, path: t, pattern: r, match: n, lazyHandlerPromise: i, lazyRoutePromise: a, handlerOverride: o, scopedContext: l }) {
  let s, u, c = Ge(e6.method), d = c ? "action" : "loader", f = (p) => {
    let v, y = new Promise((h, w) => v = w);
    u = () => v(), e6.signal.addEventListener("abort", u);
    let g = (h) => typeof p != "function" ? Promise.reject(new Error(`You cannot call the handler for a route which defines a boolean "${d}" [routeId: ${n.route.id}]`)) : p({ request: e6, url: Zu(e6, t), pattern: r, params: n.params, context: l }, ...h !== void 0 ? [h] : []), m = (async () => {
      try {
        return { type: "data", result: await (o ? o((w) => g(w)) : g()) };
      } catch (h) {
        return { type: "error", result: h };
      }
    })();
    return Promise.race([m, y]);
  };
  try {
    let p = c ? n.route.action : n.route.loader;
    if (i || a) if (p) {
      let v, [y] = await Promise.all([f(p).catch((g) => {
        v = g;
      }), i, a]);
      if (v !== void 0) throw v;
      s = y;
    } else {
      await i;
      let v = c ? n.route.action : n.route.loader;
      if (v) [s] = await Promise.all([f(v), a]);
      else if (d === "action") {
        let y = new URL(e6.url), g = y.pathname + y.search;
        throw Qe(405, { method: e6.method, pathname: g, routeId: n.route.id });
      } else return { type: "data", result: void 0 };
    }
    else if (p) s = await f(p);
    else {
      let v = new URL(e6.url), y = v.pathname + v.search;
      throw Qe(404, { pathname: y });
    }
  } catch (p) {
    return { type: "error", result: p };
  } finally {
    u && e6.signal.removeEventListener("abort", u);
  }
  return s;
}
async function qw(e6) {
  let t = e6.headers.get("Content-Type");
  return t && /\bapplication\/json\b/.test(t) ? e6.body == null ? null : e6.json() : e6.text();
}
async function Gw(e6) {
  let { result: t, type: r } = e6;
  if ($e(t)) {
    let n;
    try {
      n = await qw(t);
    } catch (i) {
      return { type: "error", error: i };
    }
    return r === "error" ? { type: "error", error: new lt(t.status, t.statusText, n), statusCode: t.status, headers: t.headers } : { type: "data", data: n, statusCode: t.status, headers: t.headers };
  }
  return r === "error" ? yn(t) ? t.data instanceof Error ? { type: "error", error: t.data, statusCode: t.init?.status, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "error", error: Zw(t), statusCode: Be(t) ? t.status : void 0, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "error", error: t, statusCode: Be(t) ? t.status : void 0 } : yn(t) ? { type: "data", data: t.data, statusCode: t.init?.status, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "data", data: t };
}
function Kw(e6, t, r, n, i) {
  let a = e6.headers.get("Location");
  if (G(a, "Redirects returned/thrown from loaders/actions must have a Location header"), !wp(a)) {
    let o = n.slice(0, n.findIndex((l) => l.route.id === r) + 1);
    a = ip(new URL(t.url), o, i, a), e6.headers.set("Location", a);
  }
  return e6;
}
var JE = ["about:", "blob:", "chrome:", "chrome-untrusted:", "content:", "data:", "devtools:", "file:", "filesystem:", "javascript:"];
function wr(e6) {
  try {
    return JE.includes(new URL(e6).protocol);
  } catch {
    return false;
  }
}
function Jy(e6, t, r, n) {
  if (wp(e6)) {
    let i = e6, a = Sl.test(i) ? new URL(yw(i, t.protocol)) : new URL(i);
    if (wr(a.toString())) throw new Error("Invalid redirect location");
    let o = Ze(a.pathname, r) != null;
    if (a.origin === t.origin && o) return xp(a.pathname) + a.search + a.hash;
  }
  try {
    let i = n.createURL(e6);
    if (wr(i.toString())) throw new Error("Invalid redirect location");
  } catch {
  }
  return e6;
}
function Ua(e6, t, r, n) {
  let i = e6.createURL(Qw(t)).toString(), a = { signal: r };
  if (n && Ge(n.formMethod)) {
    let { formMethod: o, formEncType: l } = n;
    a.method = o.toUpperCase(), l === "application/json" ? (a.headers = new Headers({ "Content-Type": l }), a.body = JSON.stringify(n.json)) : l === "text/plain" ? a.body = n.text : l === "application/x-www-form-urlencoded" && n.formData ? a.body = op(n.formData) : a.body = n.formData;
  }
  return new Request(i, a);
}
function Zu(e6, t) {
  let r = new URL(e6.url), n = typeof t == "string" ? Dt(t) : t;
  if (r.pathname = n.pathname || "/", n.search) {
    let i = new URLSearchParams(n.search), a = i.getAll("index");
    i.delete("index");
    for (let o of a.filter(Boolean)) i.append("index", o);
    r.search = i.size ? `?${i.toString()}` : "";
  } else r.search = "";
  return r.hash = n.hash || "", r;
}
function op(e6) {
  let t = new URLSearchParams();
  for (let [r, n] of e6.entries()) t.append(r, typeof n == "string" ? n : n.name);
  return t;
}
function ew(e6) {
  let t = new FormData();
  for (let [r, n] of e6.entries()) t.append(r, n);
  return t;
}
function Xw(e6, t, r, n = false, i = false) {
  let a = {}, o = null, l, s = false, u = {}, c = r && ot(r[1]) ? r[1].error : void 0;
  return e6.forEach((d) => {
    if (!(d.route.id in t)) return;
    let f = d.route.id, p = t[f];
    if (G(!ii(p), "Cannot handle redirect results in processLoaderData"), ot(p)) {
      let v = p.error;
      if (c !== void 0 && (v = c, c = void 0), o = o || {}, i) o[f] = v;
      else {
        let y = vr(e6, f);
        o[y.route.id] == null && (o[y.route.id] = v);
      }
      n || (a[f] = Iw), s || (s = true, l = Be(p.error) ? p.error.status : 500), p.headers && (u[f] = p.headers);
    } else a[f] = p.data, p.statusCode && p.statusCode !== 200 && !s && (l = p.statusCode), p.headers && (u[f] = p.headers);
  }), c !== void 0 && r && (o = { [r[0]]: c }, r[2] && (a[r[2]] = void 0)), { loaderData: a, errors: o, statusCode: l || 200, loaderHeaders: u };
}
function tw(e6, t, r, n, i, a, o) {
  let { loaderData: l, errors: s } = Xw(t, r, n);
  return i.filter((u) => !u.matches || u.matches.some((c) => c.shouldLoad)).forEach((u) => {
    let { key: c, match: d, controller: f } = u;
    if (f && f.signal.aborted) return;
    let p = a[c];
    if (G(p, "Did not find corresponding fetcher result"), ot(p)) {
      let v = vr(e6.matches, d?.route.id);
      s && s[v.route.id] || (s = { ...s, [v.route.id]: p.error }), o.delete(c);
    } else if (ii(p)) G(false, "Unhandled fetcher revalidation redirect");
    else {
      let v = qr(p.data);
      o.set(c, v);
    }
  }), { loaderData: l, errors: s };
}
function rw(e6, t, r, n) {
  let i = Object.entries(t).filter(([, a]) => a !== Iw).reduce((a, [o, l]) => (a[o] = l, a), {});
  for (let a of r) {
    let o = a.route.id;
    if (!t.hasOwnProperty(o) && e6.hasOwnProperty(o) && a.route.loader && (i[o] = e6[o]), n && n.hasOwnProperty(o)) break;
  }
  return i;
}
function nw(e6) {
  return e6 ? ot(e6[1]) ? { actionData: {} } : { actionData: { [e6[0]]: e6[1].data } } : {};
}
function vr(e6, t) {
  return (t ? e6.slice(0, e6.findIndex((n) => n.route.id === t) + 1) : [...e6]).reverse().find((n) => n.route.hasErrorBoundary === true) || e6[0];
}
function Ha(e6) {
  let t = e6.length === 1 ? e6[0] : e6.find((r) => r.index || !r.path || r.path === "/") || { id: "__shim-error-route__" };
  return { matches: [{ params: {}, pathname: "", pathnameBase: "", route: t }], route: t };
}
function Qe(e6, { pathname: t, routeId: r, method: n, type: i, message: a } = {}) {
  let o = "Unknown Server Error", l = "Unknown @remix-run/router error";
  return e6 === 400 ? (o = "Bad Request", n && t && r ? l = `You made a ${n} request to "${t}" but did not provide a \`loader\` for route "${r}", so there is no way to handle the request.` : i === "invalid-body" && (l = "Unable to encode submission body")) : e6 === 403 ? (o = "Forbidden", l = `Route "${r}" does not match URL "${t}"`) : e6 === 404 ? (o = "Not Found", l = `No route matches URL "${t}"`) : e6 === 405 && (o = "Method Not Allowed", n && t && r ? l = `You made a ${n.toUpperCase()} request to "${t}" but did not provide an \`action\` for route "${r}", so there is no way to handle the request.` : n && (l = `Invalid request method "${n.toUpperCase()}"`)), new lt(e6 || 500, o, new Error(l), true);
}
function Uu(e6) {
  let t = Object.entries(e6);
  for (let r = t.length - 1; r >= 0; r--) {
    let [n, i] = t[r];
    if (ii(i)) return { key: n, result: i };
  }
}
function Qw(e6) {
  let t = typeof e6 == "string" ? Dt(e6) : e6;
  return He({ ...t, hash: "" });
}
function eR(e6, t) {
  return e6.pathname !== t.pathname || e6.search !== t.search ? false : e6.hash === "" ? t.hash !== "" : e6.hash === t.hash ? true : t.hash !== "";
}
function lp(e6) {
  return Response.json(e6.data, e6.init ?? void 0);
}
function Zw(e6) {
  return new lt(e6.init?.status ?? 500, e6.init?.statusText ?? "Internal Server Error", e6.data);
}
function tR(e6) {
  return e6 != null && typeof e6 == "object" && Object.entries(e6).every(([t, r]) => typeof t == "string" && Jw(r));
}
function Jw(e6) {
  return e6 != null && typeof e6 == "object" && "type" in e6 && "result" in e6 && (e6.type === "data" || e6.type === "error");
}
function e2(e6) {
  return $e(e6.result) && $w.has(e6.result.status);
}
function ot(e6) {
  return e6.type === "error";
}
function ii(e6) {
  return (e6 && e6.type) === "redirect";
}
function yn(e6) {
  return typeof e6 == "object" && e6 != null && "type" in e6 && "data" in e6 && "init" in e6 && e6.type === "DataWithResponseInit";
}
function $e(e6) {
  return e6 != null && typeof e6.status == "number" && typeof e6.statusText == "string" && typeof e6.headers == "object" && typeof e6.body < "u";
}
function Nl(e6) {
  return $w.has(e6);
}
function Ga(e6) {
  return $e(e6) && Nl(e6.status) && e6.headers.has("Location");
}
function sp(e6) {
  return BE.has(e6.toUpperCase());
}
function Ge(e6) {
  return UE.has(e6.toUpperCase());
}
function Np(e6) {
  return new URLSearchParams(e6).getAll("index").some((t) => t === "");
}
function Va(e6, t) {
  let r = typeof t == "string" ? Dt(t).search : t.search;
  if (e6[e6.length - 1].route.index && Np(r || "")) return e6[e6.length - 1];
  let n = Dw(e6);
  return n[n.length - 1];
}
function iw(e6) {
  let { formMethod: t, formAction: r, formEncType: n, text: i, formData: a, json: o } = e6;
  if (!(!t || !r || !n)) {
    if (i != null) return { formMethod: t, formAction: r, formEncType: n, formData: void 0, json: void 0, text: i };
    if (a != null) return { formMethod: t, formAction: r, formEncType: n, formData: a, json: void 0, text: void 0 };
    if (o !== void 0) return { formMethod: t, formAction: r, formEncType: n, formData: void 0, json: o, text: void 0 };
  }
}
function Zh(e6, t, r, n) {
  return n ? { state: "loading", location: e6, matches: t, historyAction: r, formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text } : { state: "loading", location: e6, matches: t, historyAction: r, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
}
function rR(e6, t, r, n) {
  return { state: "submitting", location: e6, matches: t, historyAction: r, formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text };
}
function ml(e6, t) {
  return e6 ? { state: "loading", formMethod: e6.formMethod, formAction: e6.formAction, formEncType: e6.formEncType, formData: e6.formData, json: e6.json, text: e6.text, data: t } : { state: "loading", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: t };
}
function nR(e6, t) {
  return { state: "submitting", formMethod: e6.formMethod, formAction: e6.formAction, formEncType: e6.formEncType, formData: e6.formData, json: e6.json, text: e6.text, data: t ? t.data : void 0 };
}
function qr(e6) {
  return { state: "idle", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: e6 };
}
function iR(e6, t) {
  try {
    let r = e6.sessionStorage.getItem(Ow);
    if (r) {
      let n = JSON.parse(r);
      for (let [i, a] of Object.entries(n || {})) a && Array.isArray(a) && t.set(i, new Set(a || []));
    }
  } catch {
  }
}
function aR(e6, t) {
  if (t.size > 0) {
    let r = {};
    for (let [n, i] of t) r[n] = [...i];
    try {
      e6.sessionStorage.setItem(Ow, JSON.stringify(r));
    } catch (n) {
      Re(false, `Failed to save applied view transitions in sessionStorage (${n}).`);
    }
  }
}
function aw() {
  let e6, t, r = new Promise((n, i) => {
    e6 = async (a) => {
      n(a);
      try {
        await r;
      } catch {
      }
    }, t = async (a) => {
      i(a);
      try {
        await r;
      } catch {
      }
    };
  });
  return { promise: r, resolve: e6, reject: t };
}
var Tr = Ot.createContext(null);
Tr.displayName = "DataRouter";
var Kr = Ot.createContext(null);
Kr.displayName = "DataRouterState";
var Ll = Ot.createContext(false);
function Lp() {
  return Ot.useContext(Ll);
}
var eo = Ot.createContext({ isTransitioning: false });
eo.displayName = "ViewTransition";
var to = Ot.createContext(/* @__PURE__ */ new Map());
to.displayName = "Fetchers";
var Ka = Ot.createContext(null);
Ka.displayName = "Await";
var t2 = (e6) => Ot.createElement(Ka.Provider, e6);
var mt = Ot.createContext(null);
mt.displayName = "Navigation";
var oi = Ot.createContext(null);
oi.displayName = "Location";
var It = Ot.createContext({ outlet: null, matches: [], isDataRoute: false });
It.displayName = "Route";
var Mp = Ot.createContext(null);
Mp.displayName = "RouteError";
var Gr = true;
var r2 = "REACT_ROUTER_ERROR";
var oR = "REDIRECT";
var lR = "ROUTE_ERROR_RESPONSE";
function uc(e6) {
  if (e6.startsWith(`${r2}:${oR}:{`)) try {
    let t = JSON.parse(e6.slice(28));
    if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean") return t;
  } catch {
  }
}
function cc(e6) {
  if (e6.startsWith(`${r2}:${lR}:{`)) try {
    let t = JSON.parse(e6.slice(40));
    if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string") return new lt(t.status, t.statusText, t.data);
  } catch {
  }
}
function Pp(e6, { relative: t } = {}) {
  G(kn(), "useHref() may be used only in the context of a <Router> component.");
  let { basename: r, navigator: n } = B.useContext(mt), { hash: i, pathname: a, search: o } = Vi(e6, { relative: t }), l = a;
  return r !== "/" && (l = a === "/" ? r : nr([r, a])), n.createHref({ pathname: l, search: o, hash: i });
}
function kn() {
  return B.useContext(oi) != null;
}
function Ke() {
  return G(kn(), "useLocation() may be used only in the context of a <Router> component."), B.useContext(oi).location;
}
function n2() {
  return B.useContext(oi).navigationType;
}
function i2(e6) {
  G(kn(), "useMatch() may be used only in the context of a <Router> component.");
  let { pathname: t } = Ke();
  return B.useMemo(() => Ui(e6, Cw(t)), [t, e6]);
}
var a2 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function o2(e6) {
  B.useContext(mt).static || B.useLayoutEffect(e6);
}
function En() {
  let { isDataRoute: e6 } = B.useContext(It);
  return e6 ? gR() : sR();
}
function sR() {
  G(kn(), "useNavigate() may be used only in the context of a <Router> component.");
  let e6 = B.useContext(Tr), { basename: t, navigator: r } = B.useContext(mt), { matches: n } = B.useContext(It), { pathname: i } = Ke(), a = JSON.stringify(oc(n)), o = B.useRef(false);
  return o2(() => {
    o.current = true;
  }), B.useCallback((s, u = {}) => {
    if (Re(o.current, a2), !o.current) return;
    if (typeof s == "number") {
      r.go(s);
      return;
    }
    let c = Cl(s, JSON.parse(a), i, u.relative === "path");
    e6 == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : nr([t, c.pathname])), ji(typeof s == "string" ? s : He(s), r.createHref(c), Ep(r), "reject"), (u.replace ? r.replace : r.push)(c, u.state, u);
  }, [t, r, a, i, e6]);
}
var l2 = B.createContext(null);
function s2() {
  return B.useContext(l2);
}
function _p(e6) {
  let t = B.useContext(It).outlet;
  return B.useMemo(() => t && B.createElement(l2.Provider, { value: e6 }, t), [t, e6]);
}
function Ml() {
  let { matches: e6 } = B.useContext(It);
  return e6[e6.length - 1]?.params ?? {};
}
function Vi(e6, { relative: t } = {}) {
  let { matches: r } = B.useContext(It), { pathname: n } = Ke(), i = JSON.stringify(oc(r));
  return B.useMemo(() => Cl(e6, JSON.parse(i), n, t === "path"), [e6, i, n, t]);
}
function Ap(e6, t) {
  return u2(e6, t);
}
function u2(e6, t, r) {
  G(kn(), "useRoutes() may be used only in the context of a <Router> component.");
  let { navigator: n } = B.useContext(mt), { matches: i } = B.useContext(It), a = i[i.length - 1], o = a ? a.params : {}, l = a ? a.pathname : "/", s = a ? a.pathnameBase : "/", u = a && a.route;
  if (Gr) {
    let g = u && u.path || "";
    m2(l, !u || g.endsWith("*") || g.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${l}" (under <Route path="${g}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${g}"> to <Route path="${g === "/" ? "*" : `${g}/*`}">.`);
  }
  let c = Ke(), d;
  if (t) {
    let g = typeof t == "string" ? Dt(t) : t;
    G(s === "/" || g.pathname?.startsWith(s), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${s}" but pathname "${g.pathname}" was given in the \`location\` prop.`), d = g;
  } else d = c;
  let f = d.pathname || "/", p = f;
  if (s !== "/") {
    let g = s.replace(/^\//, "").split("/");
    p = "/" + f.replace(/^\//, "").split("/").slice(g.length).join("/");
  }
  let v = r && r.state.matches.length ? r.state.matches.map((g) => Object.assign(g, { route: r.manifest[g.route.id] || g.route })) : Ja(e6, { pathname: p });
  Gr && (Re(u || v != null, `No routes matched location "${d.pathname}${d.search}${d.hash}" `), Re(v == null || v[v.length - 1].route.element !== void 0 || v[v.length - 1].route.Component !== void 0 || v[v.length - 1].route.lazy !== void 0, `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`));
  let y = d2(v && v.map((g) => Object.assign({}, g, { params: Object.assign({}, o, g.params), pathname: nr([s, n.encodeLocation ? n.encodeLocation(g.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : g.pathname]), pathnameBase: g.pathnameBase === "/" ? s : nr([s, n.encodeLocation ? n.encodeLocation(g.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : g.pathnameBase]) })), i, r);
  return t && y ? B.createElement(oi.Provider, { value: { location: { pathname: "/", search: "", hash: "", state: null, key: "default", mask: void 0, ...d }, navigationType: "POP" } }, y) : y;
}
function uR() {
  let e6 = Wi(), t = Be(e6) ? `${e6.status} ${e6.statusText}` : e6 instanceof Error ? e6.message : JSON.stringify(e6), r = e6 instanceof Error ? e6.stack : null, n = "rgba(200,200,200, 0.5)", i = { padding: "0.5rem", backgroundColor: n }, a = { padding: "2px 4px", backgroundColor: n }, o = null;
  return Gr && (console.error("Error handled by React Router default ErrorBoundary:", e6), o = B.createElement(B.Fragment, null, B.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), B.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", B.createElement("code", { style: a }, "ErrorBoundary"), " or", " ", B.createElement("code", { style: a }, "errorElement"), " prop on your route."))), B.createElement(B.Fragment, null, B.createElement("h2", null, "Unexpected Application Error!"), B.createElement("h3", { style: { fontStyle: "italic" } }, t), r ? B.createElement("pre", { style: i }, r) : null, o);
}
var cR = B.createElement(uR, null);
var c2 = class extends B.Component {
  constructor(e6) {
    super(e6), this.state = { location: e6.location, revalidation: e6.revalidation, error: e6.error };
  }
  static getDerivedStateFromError(e6) {
    return { error: e6 };
  }
  static getDerivedStateFromProps(e6, t) {
    return t.location !== e6.location || t.revalidation !== "idle" && e6.revalidation === "idle" ? { error: e6.error, location: e6.location, revalidation: e6.revalidation } : { error: e6.error !== void 0 ? e6.error : t.error, location: t.location, revalidation: e6.revalidation || t.revalidation };
  }
  componentDidCatch(e6, t) {
    this.props.onError ? this.props.onError(e6, t) : console.error("React Router caught the following error during render", e6);
  }
  render() {
    let e6 = this.state.error;
    if (this.context && typeof e6 == "object" && e6 && "digest" in e6 && typeof e6.digest == "string") {
      let r = cc(e6.digest);
      r && (e6 = r);
    }
    let t = e6 !== void 0 ? B.createElement(It.Provider, { value: this.props.routeContext }, B.createElement(Mp.Provider, { value: e6, children: this.props.component })) : this.props.children;
    return this.context ? B.createElement(dR, { error: e6 }, t) : t;
  }
};
c2.contextType = Ll;
var Jh = /* @__PURE__ */ new WeakMap();
function dR({ children: e6, error: t }) {
  let { basename: r, navigator: n } = B.useContext(mt);
  if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
    let i = uc(t.digest);
    if (i) {
      let a = Jh.get(t);
      if (a) throw a;
      let o = Lw(i.location, r), l = o.absoluteURL || o.to;
      if (ji(i.location, l, Ep(n), "allow-explicit"), wr(l)) throw new Error("Invalid redirect location");
      if (Nw && !Jh.get(t)) if (o.isExternal || i.reloadDocument) window.location.href = l;
      else {
        let s = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(o.to, { replace: i.replace }));
        throw Jh.set(t, s), s;
      }
      return B.createElement("meta", { httpEquiv: "refresh", content: `0;url=${l}` });
    }
  }
  return e6;
}
function fR({ routeContext: e6, match: t, children: r }) {
  let n = B.useContext(Tr);
  return n && n.static && n.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (n.staticContext._deepestRenderedBoundaryId = t.route.id), B.createElement(It.Provider, { value: e6 }, r);
}
function d2(e6, t = [], r) {
  let n = r?.state;
  if (e6 == null) {
    if (!n) return null;
    if (n.errors) e6 = n.matches;
    else if (t.length === 0 && !n.initialized && n.matches.length > 0) e6 = n.matches;
    else return null;
  }
  let i = e6, a = n?.errors;
  if (a != null) {
    let c = i.findIndex((d) => d.route.id && a?.[d.route.id] !== void 0);
    G(c >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(",")}`), i = i.slice(0, Math.min(i.length, c + 1));
  }
  let o = false, l = -1;
  if (r && n) {
    o = n.renderFallback;
    for (let c = 0; c < i.length; c++) {
      let d = i[c];
      if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (l = c), d.route.id) {
        let { loaderData: f, errors: p } = n, v = d.route.loader && !f.hasOwnProperty(d.route.id) && (!p || p[d.route.id] === void 0);
        if (d.route.lazy || v) {
          r.isStatic && (o = true), l >= 0 ? i = i.slice(0, l + 1) : i = [i[0]];
          break;
        }
      }
    }
  }
  let s = r?.onError, u = n && s ? (c, d) => {
    s(c, { location: n.location, params: n.matches?.[0]?.params ?? {}, pattern: vn(n.matches), errorInfo: d });
  } : void 0;
  return i.reduceRight((c, d, f) => {
    let p, v = false, y = null, g = null;
    n && (p = a && d.route.id ? a[d.route.id] : void 0, y = d.route.errorElement || cR, o && (l < 0 && f === 0 ? (m2("route-fallback", false, "No `HydrateFallback` element provided to render during initial hydration"), v = true, g = null) : l === f && (v = true, g = d.route.hydrateFallbackElement || null)));
    let m = t.concat(i.slice(0, f + 1)), h = () => {
      let w;
      return p ? w = y : v ? w = g : d.route.Component ? w = B.createElement(d.route.Component, null) : d.route.element ? w = d.route.element : w = c, B.createElement(fR, { match: d, routeContext: { outlet: c, matches: m, isDataRoute: n != null }, children: w });
    };
    return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? B.createElement(c2, { location: n.location, revalidation: n.revalidation, component: y, error: p, children: h(), routeContext: { outlet: null, matches: m, isDataRoute: true }, onError: u }) : h();
  }, null);
}
function Tp(e6) {
  return `${e6} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Fp(e6) {
  let t = B.useContext(Tr);
  return G(t, Tp(e6)), t;
}
function Xr(e6) {
  let t = B.useContext(Kr);
  return G(t, Tp(e6)), t;
}
function hR(e6) {
  let t = B.useContext(It);
  return G(t, Tp(e6)), t;
}
function ro(e6) {
  let t = hR(e6), r = t.matches[t.matches.length - 1];
  return G(r.route.id, `${e6} can only be used on routes that contain a unique "id"`), r.route.id;
}
function pR() {
  return ro("useRouteId");
}
function $p() {
  let e6 = Xr("useNavigation");
  return B.useMemo(() => {
    let { matches: t, historyAction: r, ...n } = e6.navigation;
    return n;
  }, [e6.navigation]);
}
function f2() {
  let e6 = Fp("useRevalidator"), t = Xr("useRevalidator"), r = B.useCallback(async () => {
    await e6.router.revalidate();
  }, [e6.router]);
  return B.useMemo(() => ({ revalidate: r, state: t.revalidation }), [r, t.revalidation]);
}
function Pl() {
  let { matches: e6, loaderData: t } = Xr("useMatches");
  return B.useMemo(() => e6.map((r) => bw(r, t)), [e6, t]);
}
function _l() {
  let e6 = Xr("useLoaderData"), t = ro("useLoaderData");
  return e6.loaderData[t];
}
function h2(e6) {
  return Xr("useRouteLoaderData").loaderData[e6];
}
function Al() {
  let e6 = Xr("useActionData"), t = ro("useLoaderData");
  return e6.actionData ? e6.actionData[t] : void 0;
}
function Wi() {
  let e6 = B.useContext(Mp), t = Xr("useRouteError"), r = ro("useRouteError");
  return e6 !== void 0 ? e6 : t.errors?.[r];
}
function zp() {
  return B.useContext(Ka)?._data;
}
function p2() {
  return B.useContext(Ka)?._error;
}
var mR = 0;
function Op(e6) {
  let { router: t, basename: r } = Fp("useBlocker"), n = Xr("useBlocker"), [i, a] = B.useState(""), o = B.useCallback((l) => {
    if (typeof e6 != "function") return !!e6;
    if (r === "/") return e6(l);
    let { currentLocation: s, nextLocation: u, historyAction: c } = l;
    return e6({ currentLocation: { ...s, pathname: Ze(s.pathname, r) || s.pathname }, nextLocation: { ...u, pathname: Ze(u.pathname, r) || u.pathname }, historyAction: c });
  }, [r, e6]);
  return B.useEffect(() => {
    let l = String(++mR);
    return a(l), () => t.deleteBlocker(l);
  }, [t]), B.useEffect(() => {
    i !== "" && t.getBlocker(i, o);
  }, [t, i, o]), i && n.blockers.has(i) ? n.blockers.get(i) : gn;
}
function gR() {
  let { router: e6 } = Fp("useNavigate"), t = ro("useNavigate"), r = B.useRef(false);
  return o2(() => {
    r.current = true;
  }), B.useCallback(async (i, a = {}) => {
    Re(r.current, a2), r.current && (typeof i == "number" ? await e6.navigate(i) : await e6.navigate(i, { fromRouteId: t, ...a }));
  }, [e6, t]);
}
var ow = {};
function m2(e6, t, r) {
  !t && !ow[e6] && (ow[e6] = true, Re(false, r));
}
function g2(...e6) {
  let t = ro("useRoute"), r = e6[0] ?? t, n = Xr("useRoute"), i = n.matches.find(({ route: a }) => a.id === r);
  if (i !== void 0) return { handle: i.route.handle, loaderData: n.loaderData[r], actionData: n.actionData?.[r] };
}
function lw(e6) {
  return { id: e6.route.id, pathname: e6.pathname, params: e6.params, handle: e6.route.handle };
}
function v2() {
  let { location: e6, historyAction: t, matches: r, navigation: n } = Xr("unstable_useRouterState"), i = B.useMemo(() => ({ type: t, location: e6, searchParams: new URLSearchParams(e6.search), params: r[r.length - 1]?.params ?? {}, matches: r.map((o) => lw(o)) }), [e6, r, t]), a = B.useMemo(() => {
    if (n.state === "idle") return null;
    let o = { type: n.historyAction, location: n.location, searchParams: new URLSearchParams(n.location.search), params: n.matches[n.matches.length - 1]?.params ?? {}, matches: n.matches.map((l) => lw(l)) };
    return n.state === "loading" ? { ...o, state: "loading", formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text } : { ...o, state: "submitting", formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text };
  }, [n]);
  return B.useMemo(() => ({ active: i, pending: a }), [i, a]);
}
var sw = {};
function Xa(e6, t) {
  !e6 && !sw[t] && (sw[t] = true, console.warn(t));
}
var vR = "useOptimistic";
var uw = V[vR];
var yR = () => {
};
function wR(e6) {
  return uw ? uw(e6) : [e6, yR];
}
function Rn(e6) {
  let t = { hasErrorBoundary: e6.hasErrorBoundary || e6.ErrorBoundary != null || e6.errorElement != null };
  return e6.Component && (Gr && e6.element && Re(false, "You should not include both `Component` and `element` on your route - `Component` will be used."), Object.assign(t, { element: V.createElement(e6.Component), Component: void 0 })), e6.HydrateFallback && (Gr && e6.hydrateFallbackElement && Re(false, "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."), Object.assign(t, { hydrateFallbackElement: V.createElement(e6.HydrateFallback), HydrateFallback: void 0 })), e6.ErrorBoundary && (Gr && e6.errorElement && Re(false, "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."), Object.assign(t, { errorElement: V.createElement(e6.ErrorBoundary), ErrorBoundary: void 0 })), t;
}
var Yi = ["HydrateFallback", "hydrateFallbackElement"];
function dc(e6, t) {
  return Bi({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: rc({ initialEntries: t?.initialEntries, initialIndex: t?.initialIndex }), hydrationData: t?.hydrationData, routes: e6, hydrationRouteProperties: Yi, mapRouteProperties: Rn, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, instrumentations: t?.instrumentations }).initialize();
}
var xR = class {
  constructor() {
    this.status = "pending", this.promise = new Promise((e6, t) => {
      this.resolve = (r) => {
        this.status === "pending" && (this.status = "resolved", e6(r));
      }, this.reject = (r) => {
        this.status === "pending" && (this.status = "rejected", t(r));
      };
    });
  }
};
function Tl({ router: e6, flushSync: t, onError: r, useTransitions: n }) {
  n = Lp() || n;
  let [a, o] = V.useState(e6.state), [l, s] = wR(a), [u, c] = V.useState(), [d, f] = V.useState({ isTransitioning: false }), [p, v] = V.useState(), [y, g] = V.useState(), [m, h] = V.useState(), w = V.useRef(/* @__PURE__ */ new Map()), b = V.useCallback((x, { deletedFetchers: S, newErrors: N, flushSync: A, viewTransitionOpts: P }) => {
    N && r && Object.values(N).forEach((I) => r(I, { location: x.location, params: x.matches[0]?.params ?? {}, pattern: vn(x.matches) })), x.fetchers.forEach((I, re) => {
      I.data !== void 0 && w.current.set(re, I.data);
    }), S.forEach((I) => w.current.delete(I)), Xa(A === false || t != null, 'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.');
    let _ = e6.window != null && e6.window.document != null && typeof e6.window.document.startViewTransition == "function";
    if (Xa(P == null || _, "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."), !P || !_) {
      t && A ? t(() => o(x)) : n === false ? o(x) : V.startTransition(() => {
        n === true && s((I) => cw(I, x)), o(x);
      });
      return;
    }
    if (t && A) {
      t(() => {
        y && (p?.resolve(), y.skipTransition()), f({ isTransitioning: true, flushSync: true, currentLocation: P.currentLocation, nextLocation: P.nextLocation });
      });
      let I = e6.window.document.startViewTransition(() => {
        t(() => o(x));
      });
      I.finished.finally(() => {
        t(() => {
          v(void 0), g(void 0), c(void 0), f({ isTransitioning: false });
        });
      }), t(() => g(I));
      return;
    }
    y ? (p?.resolve(), y.skipTransition(), h({ state: x, currentLocation: P.currentLocation, nextLocation: P.nextLocation })) : (c(x), f({ isTransitioning: true, flushSync: false, currentLocation: P.currentLocation, nextLocation: P.nextLocation }));
  }, [e6.window, t, y, p, n, s, r]);
  V.useLayoutEffect(() => e6.subscribe(b), [e6, b]), V.useEffect(() => {
    d.isTransitioning && !d.flushSync && v(new xR());
  }, [d]), V.useEffect(() => {
    if (p && u && e6.window) {
      let x = u, S = p.promise, N = e6.window.document.startViewTransition(async () => {
        n === false ? o(x) : V.startTransition(() => {
          n === true && s((A) => cw(A, x)), o(x);
        }), await S;
      });
      N.finished.finally(() => {
        v(void 0), g(void 0), c(void 0), f({ isTransitioning: false });
      }), g(N);
    }
  }, [u, p, e6.window, n, s]), V.useEffect(() => {
    p && u && l.location.key === u.location.key && p.resolve();
  }, [p, y, l.location, u]), V.useEffect(() => {
    !d.isTransitioning && m && (c(m.state), f({ isTransitioning: true, flushSync: false, currentLocation: m.currentLocation, nextLocation: m.nextLocation }), h(void 0));
  }, [d.isTransitioning, m]);
  let k = V.useMemo(() => ({ createHref: e6.createHref, createURL: e6.createURL, encodeLocation: e6.encodeLocation, go: (x) => e6.navigate(x), push: (x, S, N) => e6.navigate(x, { state: S, preventScrollReset: N?.preventScrollReset }), replace: (x, S, N) => e6.navigate(x, { replace: true, state: S, preventScrollReset: N?.preventScrollReset }) }), [e6]), L = e6.basename || "/", D = V.useMemo(() => ({ router: e6, navigator: k, static: false, basename: L, onError: r }), [e6, k, L, r]);
  return V.createElement(V.Fragment, null, V.createElement(Tr.Provider, { value: D }, V.createElement(Kr.Provider, { value: l }, V.createElement(to.Provider, { value: w.current }, V.createElement(eo.Provider, { value: d }, V.createElement(Sn, { basename: L, location: l.location, navigationType: l.historyAction, navigator: k, useTransitions: n }, V.createElement(bR, { routes: e6.routes, manifest: e6.manifest, future: e6.future, state: l, isStatic: false, onError: r })))))), null);
}
function cw(e6, t) {
  return { ...e6, navigation: t.navigation.state !== "idle" ? t.navigation : e6.navigation, revalidation: t.revalidation !== "idle" ? t.revalidation : e6.revalidation, actionData: t.navigation.state !== "submitting" ? t.actionData : e6.actionData, fetchers: t.fetchers };
}
var bR = V.memo(y2);
function y2({ routes: e6, manifest: t, future: r, state: n, isStatic: i, onError: a }) {
  return u2(e6, void 0, { manifest: t, state: n, isStatic: i, onError: a, future: r });
}
function fc({ basename: e6, children: t, initialEntries: r, initialIndex: n, useTransitions: i }) {
  let a = V.useRef();
  a.current == null && (a.current = rc({ initialEntries: r, initialIndex: n, v5Compat: true }));
  let o = a.current, [l, s] = V.useState({ action: o.action, location: o.location }), u = V.useCallback((c) => {
    i === false ? s(c) : V.startTransition(() => s(c));
  }, [i]);
  return V.useLayoutEffect(() => o.listen(u), [o, u]), V.createElement(Sn, { basename: e6, children: t, location: l.location, navigationType: l.action, navigator: o, useTransitions: i });
}
function w2({ to: e6, replace: t, state: r, relative: n }) {
  G(kn(), "<Navigate> may be used only in the context of a <Router> component.");
  let { static: i, navigator: a } = V.useContext(mt);
  Re(!i, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");
  let { matches: o } = V.useContext(It), { pathname: l } = Ke(), s = En(), u = Cl(e6, oc(o), l, n === "path");
  ji(typeof e6 == "string" ? e6 : He(e6), a.createHref(u), Ep(a), "reject");
  let c = JSON.stringify(u);
  return V.useEffect(() => {
    s(JSON.parse(c), { replace: t, state: r, relative: n });
  }, [s, c, n, t, r]), null;
}
function hc(e6) {
  return _p(e6.context);
}
function Fl(e6) {
  G(false, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.");
}
function Sn({ basename: e6 = "/", children: t = null, location: r, navigationType: n = "POP", navigator: i, static: a = false, useTransitions: o }) {
  G(!kn(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
  let l = e6.replace(/^\/*/, "/"), s = V.useMemo(() => ({ basename: l, navigator: i, static: a, useTransitions: o, future: {} }), [l, i, a, o]);
  typeof r == "string" && (r = Dt(r));
  let { pathname: u = "/", search: c = "", hash: d = "", state: f = null, key: p = "default", mask: v } = r, y = V.useMemo(() => {
    let g = Ze(u, l);
    return g == null ? null : { location: { pathname: g, search: c, hash: d, state: f, key: p, mask: v }, navigationType: n };
  }, [l, u, c, d, f, p, n, v]);
  return Re(y != null, `<Router basename="${l}"> is not able to match the URL "${u}${c}${d}" because it does not start with the basename, so the <Router> won't render anything.`), y == null ? null : V.createElement(mt.Provider, { value: s }, V.createElement(oi.Provider, { children: t, value: y }));
}
function pc({ children: e6, location: t }) {
  return Ap(Qa(e6), t);
}
function x2({ children: e6, errorElement: t, resolve: r }) {
  let n = V.useContext(Tr), i = V.useContext(Kr), a = V.useCallback((o, l) => {
    n && n.onError && i && n.onError(o, { location: i.location, params: i.matches[0]?.params || {}, pattern: vn(i.matches), errorInfo: l });
  }, [n, i]);
  return V.createElement(kR, { resolve: r, errorElement: t, onError: a }, V.createElement(ER, null, e6));
}
var kR = class extends V.Component {
  constructor(e6) {
    super(e6), this.state = { error: null };
  }
  static getDerivedStateFromError(e6) {
    return { error: e6 };
  }
  componentDidCatch(e6, t) {
    this.props.onError ? this.props.onError(e6, t) : console.error("<Await> caught the following error during render", e6, t);
  }
  render() {
    let { children: e6, errorElement: t, resolve: r } = this.props, n = null, i = 0;
    if (!(r instanceof Promise)) i = 1, n = Promise.resolve(), Object.defineProperty(n, "_tracked", { get: () => true }), Object.defineProperty(n, "_data", { get: () => r });
    else if (this.state.error) {
      i = 2;
      let a = this.state.error;
      n = Promise.reject().catch(() => {
      }), Object.defineProperty(n, "_tracked", { get: () => true }), Object.defineProperty(n, "_error", { get: () => a });
    } else r._tracked ? (n = r, i = "_error" in n ? 2 : "_data" in n ? 1 : 0) : (i = 0, Object.defineProperty(r, "_tracked", { get: () => true }), n = r.then((a) => Object.defineProperty(r, "_data", { get: () => a }), (a) => {
      this.props.onError?.(a), Object.defineProperty(r, "_error", { get: () => a });
    }));
    if (i === 2 && !t) throw n._error;
    if (i === 2) return V.createElement(Ka.Provider, { value: n, children: t });
    if (i === 1) return V.createElement(Ka.Provider, { value: n, children: e6 });
    throw n;
  }
};
function ER({ children: e6 }) {
  let t = zp(), r = typeof e6 == "function" ? e6(t) : e6;
  return V.createElement(V.Fragment, null, r);
}
function Qa(e6, t = []) {
  let r = [];
  return V.Children.forEach(e6, (n, i) => {
    if (!V.isValidElement(n)) return;
    let a = [...t, i];
    if (n.type === V.Fragment) {
      r.push.apply(r, Qa(n.props.children, a));
      return;
    }
    G(n.type === Fl, `[${typeof n.type == "string" ? n.type : n.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), G(!n.props.index || !n.props.children, "An index route cannot have child routes.");
    let o = { id: n.props.id || a.join("-"), caseSensitive: n.props.caseSensitive, element: n.props.element, Component: n.props.Component, index: n.props.index, path: n.props.path, middleware: n.props.middleware, loader: n.props.loader, action: n.props.action, hydrateFallbackElement: n.props.hydrateFallbackElement, HydrateFallback: n.props.HydrateFallback, errorElement: n.props.errorElement, ErrorBoundary: n.props.ErrorBoundary, hasErrorBoundary: n.props.hasErrorBoundary === true || n.props.ErrorBoundary != null || n.props.errorElement != null, shouldRevalidate: n.props.shouldRevalidate, handle: n.props.handle, lazy: n.props.lazy };
    n.props.children && (o.children = Qa(n.props.children, a)), r.push(o);
  }), r;
}
var b2 = Qa;
function k2(e6) {
  return d2(e6);
}
function E2() {
  return { params: Ml(), loaderData: _l(), actionData: Al(), matches: Pl() };
}
function R2({ children: e6 }) {
  let t = E2();
  return V.cloneElement(e6, t);
}
function mc(e6) {
  return function() {
    let r = E2();
    return V.createElement(e6, r);
  };
}
function S2() {
  return { params: Ml(), loaderData: _l(), actionData: Al() };
}
function C2({ children: e6 }) {
  let t = S2();
  return V.cloneElement(e6, t);
}
function gc(e6) {
  return function() {
    let r = S2();
    return V.createElement(e6, r);
  };
}
function D2() {
  return { params: Ml(), loaderData: _l(), actionData: Al(), error: Wi() };
}
function N2({ children: e6 }) {
  let t = D2();
  return V.cloneElement(e6, t);
}
function vc(e6) {
  return function() {
    let r = D2();
    return V.createElement(e6, r);
  };
}
var qu = "get";
var Gu = "application/x-www-form-urlencoded";
function yc(e6) {
  return typeof HTMLElement < "u" && e6 instanceof HTMLElement;
}
function RR(e6) {
  return yc(e6) && e6.tagName.toLowerCase() === "button";
}
function SR(e6) {
  return yc(e6) && e6.tagName.toLowerCase() === "form";
}
function CR(e6) {
  return yc(e6) && e6.tagName.toLowerCase() === "input";
}
function DR(e6) {
  return !!(e6.metaKey || e6.altKey || e6.ctrlKey || e6.shiftKey);
}
function NR(e6, t) {
  return e6.button === 0 && (!t || t === "_self") && !DR(e6);
}
function kl(e6 = "") {
  return new URLSearchParams(typeof e6 == "string" || Array.isArray(e6) || e6 instanceof URLSearchParams ? e6 : Object.keys(e6).reduce((t, r) => {
    let n = e6[r];
    return t.concat(Array.isArray(n) ? n.map((i) => [r, i]) : [[r, n]]);
  }, []));
}
function LR(e6, t) {
  let r = kl(e6);
  return t && t.forEach((n, i) => {
    r.has(i) || t.getAll(i).forEach((a) => {
      r.append(i, a);
    });
  }), r;
}
var Hu = null;
function MR() {
  if (Hu === null) try {
    new FormData(document.createElement("form"), 0), Hu = false;
  } catch {
    Hu = true;
  }
  return Hu;
}
var PR = /* @__PURE__ */ new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function ep(e6) {
  return e6 != null && !PR.has(e6) ? (Re(false, `"${e6}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Gu}"`), null) : e6;
}
function _R(e6, t) {
  let r, n, i, a, o;
  if (SR(e6)) {
    let l = e6.getAttribute("action");
    n = l ? Ze(l, t) : null, r = e6.getAttribute("method") || qu, i = ep(e6.getAttribute("enctype")) || Gu, a = new FormData(e6);
  } else if (RR(e6) || CR(e6) && (e6.type === "submit" || e6.type === "image")) {
    let l = e6.form;
    if (l == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
    let s = e6.getAttribute("formaction") || l.getAttribute("action");
    if (n = s ? Ze(s, t) : null, r = e6.getAttribute("formmethod") || l.getAttribute("method") || qu, i = ep(e6.getAttribute("formenctype")) || ep(l.getAttribute("enctype")) || Gu, a = new FormData(l, e6), !MR()) {
      let { name: u, type: c, value: d } = e6;
      if (c === "image") {
        let f = u ? `${u}.` : "";
        a.append(`${f}x`, "0"), a.append(`${f}y`, "0");
      } else u && a.append(u, d);
    }
  } else {
    if (yc(e6)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
    r = qu, n = null, i = Gu, o = e6;
  }
  return a && i === "text/plain" && (o = a, a = void 0), { action: n, method: r.toLowerCase(), encType: i, formData: a, body: o };
}
var L2 = -1;
var Ip = -2;
var jp = -3;
var Up = -4;
var Ju = -5;
var Hp = -6;
var Bp = -7;
var M2 = "B";
var P2 = "D";
var Wa = "E";
var up = "M";
var _2 = "N";
var Ya = "P";
var A2 = "R";
var cp = "S";
var T2 = "Y";
var F2 = "U";
var dp = "Z";
var $2 = class {
  constructor() {
    this.promise = new Promise((e6, t) => {
      this.resolve = e6, this.reject = t;
    });
  }
};
function AR() {
  let e6 = new TextDecoder(), t = "";
  return new TransformStream({ transform(r, n) {
    let i = e6.decode(r, { stream: true }), a = (t + i).split(`
`);
    t = a.pop() || "";
    for (let o of a) n.enqueue(o);
  }, flush(r) {
    t && r.enqueue(t);
  } });
}
var TR = 1;
var tp = () => Date.now();
var FR = () => new Promise((e6) => setTimeout(e6, 0));
async function rp(e6) {
  let { indices: t } = this, r = t.get(e6);
  if (r) return [r];
  if (e6 === void 0) return Bp;
  if (e6 === null) return Ju;
  if (Number.isNaN(e6)) return Ip;
  if (e6 === Number.POSITIVE_INFINITY) return Hp;
  if (e6 === Number.NEGATIVE_INFINITY) return jp;
  if (e6 === 0 && 1 / e6 < 0) return Up;
  let n = this.index++;
  t.set(e6, n);
  let i = [[e6, n]];
  return await $R.call(this, i), n;
}
async function $R(e6) {
  let { deferred: t, indices: r, plugins: n, postPlugins: i } = this, a = this.stringified, o = tp(), l = (u) => {
    let c = r.get(u);
    if (c) return [c];
    if (u === void 0) return Bp;
    if (u === null) return Ju;
    if (Number.isNaN(u)) return Ip;
    if (u === Number.POSITIVE_INFINITY) return Hp;
    if (u === Number.NEGATIVE_INFINITY) return jp;
    if (u === 0 && 1 / u < 0) return Up;
    let d = this.index++;
    return r.set(u, d), e6.push([u, d]), d;
  }, s = 0;
  for (; e6.length > 0; ) {
    let u = tp();
    ++s % 6e3 === 0 && u - o >= TR && (await FR(), o = tp());
    let [c, d] = e6.pop(), f = (v) => Object.keys(v).map((y) => `"_${l(y)}":${l(v[y])}`).join(","), p = null;
    switch (typeof c) {
      case "boolean":
      case "number":
      case "string":
        a[d] = JSON.stringify(c);
        break;
      case "bigint":
        a[d] = `["${M2}","${c}"]`;
        break;
      case "symbol": {
        let v = Symbol.keyFor(c);
        v ? a[d] = `["${T2}",${JSON.stringify(v)}]` : p = new Error("Cannot encode symbol unless created with Symbol.for()");
        break;
      }
      case "object": {
        if (!c) {
          a[d] = `${Ju}`;
          break;
        }
        let v = Array.isArray(c), y = false;
        if (!v && n) for (let g of n) {
          let m = g(c);
          if (Array.isArray(m)) {
            y = true;
            let [h, ...w] = m;
            a[d] = `[${JSON.stringify(h)}`, w.length > 0 && (a[d] += `,${w.map((b) => l(b)).join(",")}`), a[d] += "]";
            break;
          }
        }
        if (!y) {
          let g = v ? "[" : "{";
          if (v) {
            for (let m = 0; m < c.length; m++) g += (m ? "," : "") + (m in c ? l(c[m]) : L2);
            a[d] = `${g}]`;
          } else if (c instanceof Date) {
            let m = c.getTime();
            a[d] = `["${P2}",${Number.isNaN(m) ? JSON.stringify("invalid") : m}]`;
          } else c instanceof URL ? a[d] = `["${F2}",${JSON.stringify(c.href)}]` : c instanceof RegExp ? a[d] = `["${A2}",${JSON.stringify(c.source)},${JSON.stringify(c.flags)}]` : c instanceof Set ? c.size > 0 ? a[d] = `["${cp}",${[...c].map((m) => l(m)).join(",")}]` : a[d] = `["${cp}"]` : c instanceof Map ? c.size > 0 ? a[d] = `["${up}",${[...c].flatMap(([m, h]) => [l(m), l(h)]).join(",")}]` : a[d] = `["${up}"]` : c instanceof Promise ? (a[d] = `["${Ya}",${d}]`, t[d] = c) : c instanceof Error ? (a[d] = `["${Wa}",${JSON.stringify(c.message)}`, c.name !== "Error" && (a[d] += `,${JSON.stringify(c.name)}`), a[d] += "]") : Object.getPrototypeOf(c) === null ? a[d] = `["${_2}",{${f(c)}}]` : OR(c) ? a[d] = `{${f(c)}}` : p = new Error("Cannot encode object with prototype");
        }
        break;
      }
      default: {
        let v = Array.isArray(c), y = false;
        if (!v && n) for (let g of n) {
          let m = g(c);
          if (Array.isArray(m)) {
            y = true;
            let [h, ...w] = m;
            a[d] = `[${JSON.stringify(h)}`, w.length > 0 && (a[d] += `,${w.map((b) => l(b)).join(",")}`), a[d] += "]";
            break;
          }
        }
        y || (p = new Error("Cannot encode function or unexpected type"));
      }
    }
    if (p) {
      let v = false;
      if (i) for (let y of i) {
        let g = y(c);
        if (Array.isArray(g)) {
          v = true;
          let [m, ...h] = g;
          a[d] = `[${JSON.stringify(m)}`, h.length > 0 && (a[d] += `,${h.map((w) => l(w)).join(",")}`), a[d] += "]";
          break;
        }
      }
      if (!v) throw p;
    }
  }
}
var zR = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function OR(e6) {
  let t = Object.getPrototypeOf(e6);
  return t === Object.prototype || t === null || Object.getOwnPropertyNames(t).sort().join("\0") === zR;
}
var Bu = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : void 0;
function fp(e6) {
  let { hydrated: t, values: r } = this;
  if (typeof e6 == "number") return dw.call(this, e6);
  if (!Array.isArray(e6) || !e6.length) throw new SyntaxError();
  let n = r.length;
  for (let i of e6) r.push(i);
  return t.length = r.length, dw.call(this, n);
}
function dw(e6) {
  let { hydrated: t, values: r, deferred: n, plugins: i } = this, a, o = [[e6, (s) => {
    a = s;
  }]], l = [];
  for (; o.length > 0; ) {
    let [s, u] = o.pop();
    switch (s) {
      case Bp:
        u(void 0);
        continue;
      case Ju:
        u(null);
        continue;
      case Ip:
        u(NaN);
        continue;
      case Hp:
        u(1 / 0);
        continue;
      case jp:
        u(-1 / 0);
        continue;
      case Up:
        u(-0);
        continue;
    }
    if (t[s]) {
      u(t[s]);
      continue;
    }
    let c = r[s];
    if (!c || typeof c != "object") {
      t[s] = c, u(c);
      continue;
    }
    if (Array.isArray(c)) if (typeof c[0] == "string") {
      let [d, f, p] = c;
      switch (d) {
        case P2:
          u(t[s] = new Date(f));
          continue;
        case F2:
          u(t[s] = new URL(f));
          continue;
        case M2:
          u(t[s] = BigInt(f));
          continue;
        case A2:
          u(t[s] = new RegExp(f, p));
          continue;
        case T2:
          u(t[s] = Symbol.for(f));
          continue;
        case cp:
          let v = /* @__PURE__ */ new Set();
          t[s] = v;
          for (let b = c.length - 1; b > 0; b--) o.push([c[b], (k) => {
            v.add(k);
          }]);
          u(v);
          continue;
        case up:
          let y = /* @__PURE__ */ new Map();
          t[s] = y;
          for (let b = c.length - 2; b > 0; b -= 2) {
            let k = [];
            o.push([c[b + 1], (L) => {
              k[1] = L;
            }]), o.push([c[b], (L) => {
              k[0] = L;
            }]), l.push(() => {
              y.set(k[0], k[1]);
            });
          }
          u(y);
          continue;
        case _2:
          let g = /* @__PURE__ */ Object.create(null);
          t[s] = g;
          for (let b of Object.keys(f).reverse()) {
            let k = [];
            o.push([f[b], (L) => {
              k[1] = L;
            }]), o.push([Number(b.slice(1)), (L) => {
              k[0] = L;
            }]), l.push(() => {
              g[k[0]] = k[1];
            });
          }
          u(g);
          continue;
        case Ya:
          if (t[f]) u(t[s] = t[f]);
          else {
            let b = new $2();
            n[f] = b, u(t[s] = b.promise);
          }
          continue;
        case Wa:
          let [, m, h] = c, w = h && Bu && kp.includes(h) && h in Bu && typeof Bu[h] == "function" ? new Bu[h](m) : new Error(m);
          t[s] = w, u(w);
          continue;
        case dp:
          u(t[s] = t[f]);
          continue;
        default:
          if (Array.isArray(i)) {
            let b = [], k = c.slice(1);
            for (let L = 0; L < k.length; L++) {
              let D = k[L];
              o.push([D, (x) => {
                b[L] = x;
              }]);
            }
            l.push(() => {
              for (let L of i) {
                let D = L(c[0], ...b);
                if (D) {
                  u(t[s] = D.value);
                  return;
                }
              }
              throw new SyntaxError();
            });
            continue;
          }
          throw new SyntaxError();
      }
    } else {
      let d = [];
      t[s] = d;
      for (let f = 0; f < c.length; f++) {
        let p = c[f];
        p !== L2 && o.push([p, (v) => {
          d[f] = v;
        }]);
      }
      u(d);
      continue;
    }
    else {
      let d = {};
      t[s] = d;
      for (let f of Object.keys(c).reverse()) {
        let p = [];
        o.push([c[f], (v) => {
          p[1] = v;
        }]), o.push([Number(f.slice(1)), (v) => {
          p[0] = v;
        }]), l.push(() => {
          d[p[0]] = p[1];
        });
      }
      u(d);
      continue;
    }
  }
  for (; l.length > 0; ) l.pop()();
  return a;
}
async function IR(e6, t) {
  let { plugins: r } = t ?? {}, n = new $2(), i = e6.pipeThrough(AR()).getReader(), a = { values: [], hydrated: [], deferred: {}, plugins: r }, o = await jR.call(a, i), l = n.promise;
  return o.done ? n.resolve() : l = UR.call(a, i).then(n.resolve).catch((s) => {
    for (let u of Object.values(a.deferred)) u.reject(s);
    n.reject(s);
  }), { done: l.then(() => i.closed), value: o.value };
}
async function jR(e6) {
  let t = await e6.read();
  if (!t.value) throw new SyntaxError();
  let r;
  try {
    r = JSON.parse(t.value);
  } catch {
    throw new SyntaxError();
  }
  return { done: t.done, value: fp.call(this, r) };
}
async function UR(e6) {
  let t = await e6.read();
  for (; !t.done; ) {
    if (!t.value) continue;
    let r = t.value;
    switch (r[0]) {
      case Ya: {
        let n = r.indexOf(":"), i = Number(r.slice(1, n)), a = this.deferred[i];
        if (!a) throw new Error(`Deferred ID ${i} not found in stream`);
        let o = r.slice(n + 1), l;
        try {
          l = JSON.parse(o);
        } catch {
          throw new SyntaxError();
        }
        let s = fp.call(this, l);
        a.resolve(s);
        break;
      }
      case Wa: {
        let n = r.indexOf(":"), i = Number(r.slice(1, n)), a = this.deferred[i];
        if (!a) throw new Error(`Deferred ID ${i} not found in stream`);
        let o = r.slice(n + 1), l;
        try {
          l = JSON.parse(o);
        } catch {
          throw new SyntaxError();
        }
        let s = fp.call(this, l);
        a.reject(s);
        break;
      }
      default:
        throw new SyntaxError();
    }
    t = await e6.read();
  }
}
function z2(e6, t) {
  let { onComplete: r, plugins: n, postPlugins: i, signal: a } = t ?? {}, o = { deferred: {}, index: 0, indices: /* @__PURE__ */ new Map(), stringified: [], plugins: n, postPlugins: i, signal: a }, l = new TextEncoder(), s = 0;
  return new ReadableStream({ async start(c) {
    let d = await rp.call(o, e6);
    if (Array.isArray(d)) throw new Error("This should never happen");
    d < 0 ? c.enqueue(l.encode(`${d}
`)) : (c.enqueue(l.encode(`[${o.stringified.join(",")}]
`)), s = o.stringified.length - 1);
    let f = /* @__PURE__ */ new WeakSet(), p = Promise.resolve();
    if (Object.keys(o.deferred).length) {
      let v, y = new Promise((g, m) => {
        if (v = g, a) {
          let h = () => m(a.reason || new Error("Signal was aborted."));
          a.aborted ? h() : a.addEventListener("abort", (w) => {
            h();
          });
        }
      });
      for (; Object.keys(o.deferred).length > 0; ) {
        for (let [g, m] of Object.entries(o.deferred)) f.has(m) || f.add(o.deferred[Number(g)] = Promise.race([y, m]).then((h) => (p = p.then(async () => {
          let w = await rp.call(o, h);
          if (Array.isArray(w)) c.enqueue(l.encode(`${Ya}${g}:[["${dp}",${w[0]}]]
`)), o.index++, s++;
          else if (w < 0) c.enqueue(l.encode(`${Ya}${g}:${w}
`));
          else {
            let b = o.stringified.slice(s + 1).join(",");
            c.enqueue(l.encode(`${Ya}${g}:[${b}]
`)), s = o.stringified.length - 1;
          }
        }), p), (h) => (p = p.then(async () => {
          (!h || typeof h != "object" || !(h instanceof Error)) && (h = new Error("An unknown error occurred"));
          let w = await rp.call(o, h);
          if (Array.isArray(w)) c.enqueue(l.encode(`${Wa}${g}:[["${dp}",${w[0]}]]
`)), o.index++, s++;
          else if (w < 0) c.enqueue(l.encode(`${Wa}${g}:${w}
`));
          else {
            let b = o.stringified.slice(s + 1).join(",");
            c.enqueue(l.encode(`${Wa}${g}:[${b}]
`)), s = o.stringified.length - 1;
          }
        }), p)).finally(() => {
          delete o.deferred[Number(g)];
        }));
        await Promise.race(Object.values(o.deferred));
      }
      v();
    }
    await Promise.all(Object.values(o.deferred)), await p, c.close(), r?.();
  } });
}
async function O2(e6) {
  let t = { signal: e6.signal };
  if (e6.method !== "GET") {
    t.method = e6.method;
    let r = e6.headers.get("Content-Type");
    r && /\bapplication\/json\b/.test(r) ? (t.headers = { "Content-Type": r }, t.body = JSON.stringify(await e6.json())) : r && /\btext\/plain\b/.test(r) ? (t.headers = { "Content-Type": r }, t.body = await e6.text()) : r && /\bapplication\/x-www-form-urlencoded\b/.test(r) ? t.body = new URLSearchParams(await e6.text()) : t.body = await e6.formData();
  }
  return t;
}
var HR = { "&": "\\u0026", ">": "\\u003e", "<": "\\u003c", "\u2028": "\\u2028", "\u2029": "\\u2029" };
var BR = /[&><\u2028\u2029]/g;
function bn(e6) {
  return e6.replace(BR, (t) => HR[t]);
}
function Ct(e6, t) {
  if (e6 === false || e6 === null || typeof e6 > "u") throw new Error(t);
}
var Ar = /* @__PURE__ */ Symbol("SingleFetchRedirect");
var I2 = class extends Error {
};
var wc = 202;
var Vp = /* @__PURE__ */ new Set([100, 101, 204, 205]);
function Wp({ context: e6, identifier: t, reader: r, textDecoder: n, nonce: i }) {
  if (!e6.renderMeta || !e6.renderMeta.didRenderScripts) return null;
  e6.renderMeta.streamCache || (e6.renderMeta.streamCache = {});
  let { streamCache: a } = e6.renderMeta, o = a[t];
  if (o || (o = a[t] = r.read().then((c) => {
    a[t].result = { done: c.done, value: n.decode(c.value, { stream: true }) };
  }).catch((c) => {
    a[t].error = c;
  })), o.error) throw o.error;
  if (o.result === void 0) throw o;
  let { done: l, value: s } = o.result, u = s ? gr.createElement("script", { nonce: i, dangerouslySetInnerHTML: { __html: `window.__reactRouterContext.streamController.enqueue(${bn(JSON.stringify(s))});` } }) : null;
  return l ? gr.createElement(gr.Fragment, null, u, gr.createElement("script", { nonce: i, dangerouslySetInnerHTML: { __html: "window.__reactRouterContext.streamController.close();" } })) : gr.createElement(gr.Fragment, null, u, gr.createElement(gr.Suspense, null, gr.createElement(Wp, { context: e6, identifier: t + 1, reader: r, textDecoder: n, nonce: i })));
}
function xc(e6, t, r, n, i, a) {
  let o = j2(e6, (l) => {
    let s = t.routes[l.route.id];
    return Ct(s, "Route not found in manifest"), { hasLoader: s.hasLoader, hasClientLoader: s.hasClientLoader };
  }, KR, n, i, a);
  return async (l) => l.runClientMiddleware(o);
}
function j2(e6, t, r, n, i, a, o = () => true) {
  return async (l) => {
    let { request: s, matches: u, fetcherKey: c } = l, d = e6();
    if (s.method !== "GET") return VR(l, r, i, a);
    let f = u.some((p) => {
      let { hasLoader: v, hasClientLoader: y } = t(p);
      return p.shouldCallHandler() && v && !y;
    });
    return !n && !f ? WR(l, t, r, i, a) : c ? GR(l, r, i, a) : YR(l, d, t, r, n, i, a, o);
  };
}
async function VR(e6, t, r, n) {
  let i = e6.matches.find((l) => l.shouldCallHandler());
  Ct(i, "No action match found");
  let a, o = await i.resolve(async (l) => await l(async () => {
    let { data: u, status: c } = await t(e6, r, n, [i.route.id]);
    return a = c, El(u, i.route.id);
  }));
  return $e(o.result) || Be(o.result) || yn(o.result) ? { [i.route.id]: o } : { [i.route.id]: { type: o.type, result: bp(o.result, a) } };
}
async function WR(e6, t, r, n, i) {
  let a = e6.matches.filter((l) => l.shouldCallHandler()), o = {};
  return await Promise.all(a.map((l) => l.resolve(async (s) => {
    try {
      let { hasClientLoader: u } = t(l), c = l.route.id, d = u ? await s(async () => {
        let { data: f } = await r(e6, n, i, [c]);
        return El(f, c);
      }) : await s();
      o[l.route.id] = { type: "data", result: d };
    } catch (u) {
      o[l.route.id] = { type: "error", result: u };
    }
  }))), o;
}
async function YR(e6, t, r, n, i, a, o, l = () => true) {
  let s = /* @__PURE__ */ new Set(), u = false, c = e6.matches.map(() => fw()), d = fw(), f = {}, p = Promise.all(e6.matches.map(async (y, g) => y.resolve(async (m) => {
    c[g].resolve();
    let h = y.route.id, { hasLoader: w, hasClientLoader: b } = r(y), k = !y.shouldRevalidateArgs || y.shouldRevalidateArgs.actionStatus == null || y.shouldRevalidateArgs.actionStatus < 400;
    if (!y.shouldCallHandler(k)) {
      u || (u = y.shouldRevalidateArgs != null && w);
      return;
    }
    if (l(y) && b) {
      w && (u = true);
      try {
        let D = await m(async () => {
          let { data: x } = await n(e6, a, o, [h]);
          return El(x, h);
        });
        f[h] = { type: "data", result: D };
      } catch (D) {
        f[h] = { type: "error", result: D };
      }
      return;
    }
    w && s.add(h);
    try {
      let D = await m(async () => {
        let x = await d.promise;
        return El(x, h);
      });
      f[h] = { type: "data", result: D };
    } catch (D) {
      f[h] = { type: "error", result: D };
    }
  })));
  if (await Promise.all(c.map((y) => y.promise)), (!t.state.initialized && t.state.navigation.state === "idle" || s.size === 0) && !window.__reactRouterHdrActive) d.resolve({ routes: {} });
  else {
    let y = i && u && s.size > 0 ? [...s.keys()] : void 0;
    try {
      let g = await n(e6, a, o, y);
      d.resolve(g.data);
    } catch (g) {
      d.reject(g);
    }
  }
  return await p, await qR(d.promise, e6.matches, s, f), f;
}
async function qR(e6, t, r, n) {
  try {
    let i, a = await e6;
    if ("routes" in a) {
      for (let o of t) if (o.route.id in a.routes) {
        let l = a.routes[o.route.id];
        if ("error" in l) {
          i = l.error, n[o.route.id]?.result == null && (n[o.route.id] = { type: "error", result: i });
          break;
        }
      }
    }
    i !== void 0 && Array.from(r.values()).forEach((o) => {
      n[o].result instanceof I2 && (n[o].result = i);
    });
  } catch {
  }
}
async function GR(e6, t, r, n) {
  let i = e6.matches.find((l) => l.shouldCallHandler());
  Ct(i, "No fetcher match found");
  let a = i.route.id, o = await i.resolve(async (l) => l(async () => {
    let { data: s } = await t(e6, r, n, [a]);
    return El(s, a);
  }));
  return { [i.route.id]: o };
}
function U2(e6) {
  let t = e6.searchParams.getAll("index");
  e6.searchParams.delete("index");
  let r = [];
  for (let n of t) n && r.push(n);
  for (let n of r) e6.searchParams.append("index", n);
  return e6;
}
function bc(e6, t, r, n) {
  let i = typeof e6 == "string" ? new URL(e6, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e6;
  return r ? i.pathname.endsWith("/") ? i.pathname = `${i.pathname}_.${n}` : i.pathname = `${i.pathname}.${n}` : i.pathname === "/" ? i.pathname = `_root.${n}` : t && Ze(i.pathname, t) === "/" ? i.pathname = `${qa(t)}/_root.${n}` : i.pathname = `${qa(i.pathname)}.${n}`, i;
}
async function KR(e6, t, r, n) {
  let { request: i } = e6, a = bc(i.url, t, r, "data");
  i.method === "GET" && (a = U2(a), n && a.searchParams.set("_routes", n.join(",")));
  let o = await fetch(a, await O2(i));
  if (o.status >= 400 && !o.headers.has("X-Remix-Response")) throw new lt(o.status, o.statusText, await o.text());
  if (o.status === 204 && o.headers.has("X-Remix-Redirect")) return { status: wc, data: { redirect: { redirect: o.headers.get("X-Remix-Redirect"), status: Number(o.headers.get("X-Remix-Status") || "302"), revalidate: o.headers.get("X-Remix-Revalidate") === "true", reload: o.headers.get("X-Remix-Reload-Document") === "true", replace: o.headers.get("X-Remix-Replace") === "true" } } };
  if (Vp.has(o.status)) {
    let l = {};
    return n && i.method !== "GET" && (l[n[0]] = { data: void 0 }), { status: o.status, data: { routes: l } };
  }
  Ct(o.body, "No response body to decode");
  try {
    let l = await qi(o.body, window), s;
    if (i.method === "GET") {
      let u = l.value;
      Ar in u ? s = { redirect: u[Ar] } : s = { routes: u };
    } else {
      let u = l.value, c = n?.[0];
      Ct(c, "No routeId found for single fetch call decoding"), "redirect" in u ? s = { redirect: u } : s = { routes: { [c]: u } };
    }
    return { status: o.status, data: s };
  } catch {
    throw new Error("Unable to decode turbo-stream response");
  }
}
function qi(e6, t) {
  return IR(e6, { plugins: [(r, ...n) => {
    if (r === "SanitizedError") {
      let [i, a, o] = n, l = Error;
      i && kp.includes(i) && i in t && typeof t[i] == "function" && (l = t[i]);
      let s = new l(a);
      return s.stack = o, { value: s };
    }
    if (r === "ErrorResponse") {
      let [i, a, o] = n;
      return { value: new lt(a, o, i) };
    }
    if (r === "SingleFetchRedirect") return { value: { [Ar]: n[0] } };
    if (r === "SingleFetchClassInstance") return { value: n[0] };
    if (r === "SingleFetchFallback") return { value: void 0 };
  }] });
}
function El(e6, t) {
  if ("redirect" in e6) {
    let { redirect: n, revalidate: i, reload: a, replace: o, status: l } = e6.redirect;
    throw Hi(n, { status: l, headers: { ...i ? { "X-Remix-Revalidate": "yes" } : null, ...a ? { "X-Remix-Reload-Document": "yes" } : null, ...o ? { "X-Remix-Replace": "yes" } : null } });
  }
  let r = e6.routes[t];
  if (r == null) throw new I2(`No result found for routeId "${t}"`);
  if ("error" in r) throw r.error;
  if ("data" in r) return r.data;
  throw new Error(`Invalid response found for routeId "${t}"`);
}
function fw() {
  let e6, t, r = new Promise((n, i) => {
    e6 = async (a) => {
      n(a);
      try {
        await r;
      } catch {
      }
    }, t = async (a) => {
      i(a);
      try {
        await r;
      } catch {
      }
    };
  });
  return { promise: r, resolve: e6, reject: t };
}
async function H2(e6, t) {
  if (e6.id in t) return t[e6.id];
  try {
    let r = await import(e6.module);
    return t[e6.id] = r, r;
  } catch (r) {
    if (console.error(`Error loading route module \`${e6.module}\`, reloading page...`), console.error(r), window.__reactRouterContext && window.__reactRouterContext.isSpaMode && import.meta.hot) throw r;
    return window.location.reload(), new Promise(() => {
    });
  }
}
function XR(e6, t, r) {
  let n = e6.map((a) => {
    let o = t[a.route.id], l = r.routes[a.route.id];
    return [l && l.css ? l.css.map((s) => ({ rel: "stylesheet", href: s })) : [], o?.links?.() || []];
  }).flat(2), i = qp(e6, r);
  return Y2(n, i);
}
function B2(e6) {
  return e6.css ? e6.css.map((t) => ({ rel: "stylesheet", href: t })) : [];
}
async function QR(e6) {
  if (!e6.css) return;
  let t = B2(e6);
  await Promise.all(t.map(W2));
}
async function V2(e6, t) {
  if (!e6.css && !t.links || !rS()) return;
  let r = [];
  if (e6.css && r.push(...B2(e6)), t.links && r.push(...t.links()), r.length === 0) return;
  let n = [];
  for (let i of r) !Yp(i) && i.rel === "stylesheet" && n.push({ ...i, rel: "preload", as: "style" });
  await Promise.all(n.map(W2));
}
async function W2(e6) {
  return new Promise((t) => {
    if (e6.media && !window.matchMedia(e6.media).matches || document.querySelector(`link[rel="stylesheet"][href="${e6.href}"]`)) return t();
    let r = document.createElement("link");
    Object.assign(r, e6);
    function n() {
      document.head.contains(r) && document.head.removeChild(r);
    }
    r.onload = () => {
      n(), t();
    }, r.onerror = () => {
      n(), t();
    }, document.head.appendChild(r);
  });
}
function Yp(e6) {
  return e6 != null && typeof e6.page == "string";
}
function ZR(e6) {
  return e6 == null ? false : e6.href == null ? e6.rel === "preload" && typeof e6.imageSrcSet == "string" && typeof e6.imageSizes == "string" : typeof e6.rel == "string" && typeof e6.href == "string";
}
async function JR(e6, t, r) {
  let n = await Promise.all(e6.map(async (i) => {
    let a = t.routes[i.route.id];
    if (a) {
      let o = await H2(a, r);
      return o.links ? o.links() : [];
    }
    return [];
  }));
  return Y2(n.flat(1).filter(ZR).filter((i) => i.rel === "stylesheet" || i.rel === "preload").map((i) => i.rel === "stylesheet" ? { ...i, rel: "prefetch", as: "style" } : { ...i, rel: "prefetch" }));
}
function hw(e6, t, r, n, i, a) {
  let o = (s, u) => r[u] ? s.route.id !== r[u].route.id : true, l = (s, u) => r[u].pathname !== s.pathname || r[u].route.path?.endsWith("*") && r[u].params["*"] !== s.params["*"];
  return a === "assets" ? t.filter((s, u) => o(s, u) || l(s, u)) : a === "data" ? t.filter((s, u) => {
    let c = n.routes[s.route.id];
    if (!c || !c.hasLoader) return false;
    if (o(s, u) || l(s, u)) return true;
    if (s.route.shouldRevalidate) {
      let d = s.route.shouldRevalidate({ currentUrl: new URL(i.pathname + i.search + i.hash, window.origin), currentParams: r[0]?.params || {}, nextUrl: new URL(e6, window.origin), nextParams: s.params, defaultShouldRevalidate: true });
      if (typeof d == "boolean") return d;
    }
    return true;
  }) : [];
}
function qp(e6, t, { includeHydrateFallback: r } = {}) {
  return eS(e6.map((n) => {
    let i = t.routes[n.route.id];
    if (!i) return [];
    let a = [i.module];
    return i.clientActionModule && (a = a.concat(i.clientActionModule)), i.clientLoaderModule && (a = a.concat(i.clientLoaderModule)), r && i.hydrateFallbackModule && (a = a.concat(i.hydrateFallbackModule)), i.imports && (a = a.concat(i.imports)), a;
  }).flat(1));
}
function eS(e6) {
  return [...new Set(e6)];
}
function tS(e6) {
  let t = {}, r = Object.keys(e6).sort();
  for (let n of r) t[n] = e6[n];
  return t;
}
function Y2(e6, t) {
  let r = /* @__PURE__ */ new Set(), n = new Set(t);
  return e6.reduce((i, a) => {
    if (t && !Yp(a) && a.as === "script" && a.href && n.has(a.href)) return i;
    let l = JSON.stringify(tS(a));
    return r.has(l) || (r.add(l), i.push({ key: l, link: a })), i;
  }, []);
}
var Vu;
function rS() {
  if (Vu !== void 0) return Vu;
  let e6 = document.createElement("link");
  return Vu = e6.relList.supports("preload"), e6 = null, Vu;
}
function nS() {
  let { nonce: e6 } = Qr();
  return hp.createElement(pp, { title: "Loading...", renderScripts: true }, Gr ? hp.createElement("script", { nonce: e6, dangerouslySetInnerHTML: { __html: `
              console.log(
                "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this " +
                "when your app is loading JS modules and/or running \`clientLoader\` " +
                "functions. Check out https://reactrouter.com/start/framework/route-module#hydratefallback " +
                "for more information."
              );
            ` } }) : null);
}
function Gp(e6) {
  let t = {};
  return Object.values(e6).forEach((r) => {
    if (r) {
      let n = r.parentId || "";
      t[n] || (t[n] = []), t[n].push(r);
    }
  }), t;
}
function G2(e6, t, r) {
  let n = K2(t), i = t.HydrateFallback && (!r || e6.id === "root") ? t.HydrateFallback : e6.id === "root" ? nS : void 0, a = t.ErrorBoundary ? t.ErrorBoundary : e6.id === "root" ? () => ri.createElement(tx, { error: Wi() }) : void 0;
  return e6.id === "root" && t.Layout ? { ...n ? { element: ri.createElement(t.Layout, null, ri.createElement(n, null)) } : { Component: n }, ...a ? { errorElement: ri.createElement(t.Layout, null, ri.createElement(a, null)) } : { ErrorBoundary: a }, ...i ? { hydrateFallbackElement: ri.createElement(t.Layout, null, ri.createElement(i, null)) } : { HydrateFallback: i } } : { Component: n, ErrorBoundary: a, HydrateFallback: i };
}
function Kp(e6, t, r, n, i = "", a = Gp(e6), o = Promise.resolve({ Component: () => null })) {
  return (a[i] || []).map((l) => {
    let s = t[l.id];
    Ct(s, "No `routeModule` available to create server routes");
    let u = { ...G2(l, s, n), caseSensitive: l.caseSensitive, id: l.id, index: l.index, path: l.path, handle: s.handle, lazy: n ? () => o : void 0, loader: l.hasLoader || l.hasClientLoader ? () => null : void 0 }, c = Kp(e6, t, r, n, l.id, a, o);
    return c.length > 0 && (u.children = c), u;
  });
}
function kc(e6, t, r, n, i, a) {
  return Gi(t, r, n, i, a, "", Gp(t), e6);
}
function Wu(e6, t) {
  if (e6 === "loader" && !t.hasLoader || e6 === "action" && !t.hasAction) {
    let n = `You are trying to call ${e6 === "action" ? "serverAction()" : "serverLoader()"} on a route that does not have a server ${e6} (routeId: "${t.id}")`;
    throw console.error(n), new lt(400, "Bad Request", new Error(n), true);
  }
}
function Ku(e6, t) {
  let r = e6 === "clientAction" ? "a" : "an", n = `Route "${t}" does not have ${r} ${e6}, but you are trying to submit to it. To fix this, please add ${r} \`${e6}\` function to the route`;
  throw console.error(n), new lt(405, "Method Not Allowed", new Error(n), true);
}
function Gi(e6, t, r, n, i, a = "", o = Gp(e6), l) {
  return (o[a] || []).map((s) => {
    let u = t[s.id];
    function c(h) {
      return Ct(typeof h == "function", "No single fetch function available for route handler"), h();
    }
    function d(h) {
      return s.hasLoader ? c(h) : Promise.resolve(null);
    }
    function f(h) {
      if (!s.hasAction) throw Ku("action", s.id);
      return c(h);
    }
    function p(h) {
      import(h);
    }
    function v(h) {
      h.clientActionModule && p(h.clientActionModule), h.clientLoaderModule && p(h.clientLoaderModule);
    }
    async function y(h) {
      let w = t[s.id], b = w ? V2(s, w) : Promise.resolve();
      try {
        return h();
      } finally {
        await b;
      }
    }
    let g = { id: s.id, index: s.index, path: s.path };
    if (u) {
      Object.assign(g, { ...g, ...G2(s, u, i), middleware: u.clientMiddleware, handle: u.handle, shouldRevalidate: pw(g.path, u, s, n, l) });
      let h = r && r.loaderData && s.id in r.loaderData, w = h ? r?.loaderData?.[s.id] : void 0, b = r && r.errors && s.id in r.errors, k = b ? r?.errors?.[s.id] : void 0, L = l == null && (u.clientLoader?.hydrate === true || !s.hasLoader);
      g.loader = async ({ request: D, params: x, context: S, pattern: N, url: A }, P) => {
        let _ = L;
        return L = false, await y(async () => (Ct(u, "No `routeModule` available for critical-route loader"), u.clientLoader ? u.clientLoader({ request: D, params: x, context: S, pattern: N, url: A, async serverLoader() {
          if (Wu("loader", s), _) {
            if (h) return w;
            if (b) throw k;
          }
          return d(P);
        } }) : d(P)));
      }, g.loader.hydrate = li(s.id, u.clientLoader, s.hasLoader, i), g.action = ({ request: D, params: x, context: S, pattern: N, url: A }, P) => y(async () => {
        if (Ct(u, "No `routeModule` available for critical-route action"), !u.clientAction) {
          if (i) throw Ku("clientAction", s.id);
          return f(P);
        }
        return u.clientAction({ request: D, params: x, context: S, pattern: N, url: A, async serverAction() {
          return Wu("action", s), f(P);
        } });
      });
    } else {
      s.hasClientLoader || (g.loader = (b, k) => y(() => d(k))), s.hasClientAction || (g.action = (b, k) => y(() => {
        if (i) throw Ku("clientAction", s.id);
        return f(k);
      }));
      let h;
      async function w() {
        return h ? await h : (h = (async () => {
          (s.clientLoaderModule || s.clientActionModule) && await new Promise((k) => setTimeout(k, 0));
          let b = aS(s, t);
          return v(s), await b;
        })(), await h);
      }
      g.lazy = { loader: s.hasClientLoader ? async () => {
        let { clientLoader: b } = s.clientLoaderModule ? await import(s.clientLoaderModule) : await w();
        return Ct(b, "No `clientLoader` export found"), (k, L) => b({ ...k, async serverLoader() {
          return Wu("loader", s), d(L);
        } });
      } : void 0, action: s.hasClientAction ? async () => {
        let b = s.clientActionModule ? import(s.clientActionModule) : w();
        v(s);
        let { clientAction: k } = await b;
        return Ct(k, "No `clientAction` export found"), (L, D) => k({ ...L, async serverAction() {
          return Wu("action", s), f(D);
        } });
      } : void 0, middleware: s.hasClientMiddleware ? async () => {
        let { clientMiddleware: b } = s.clientMiddlewareModule ? await import(s.clientMiddlewareModule) : await w();
        return Ct(b, "No `clientMiddleware` export found"), b;
      } : void 0, shouldRevalidate: async () => {
        let b = await w();
        return pw(g.path, b, s, n, l);
      }, handle: async () => (await w()).handle, Component: async () => (await w()).Component, ErrorBoundary: s.hasErrorBoundary ? async () => (await w()).ErrorBoundary : void 0 };
    }
    let m = Gi(e6, t, r, n, i, s.id, o, l);
    return m.length > 0 && (g.children = m), g;
  });
}
function pw(e6, t, r, n, i) {
  if (i) return iS(r.id, t.shouldRevalidate, i);
  if (!n && r.hasLoader && !r.hasClientLoader) {
    let a = e6 ? yp(e6)[1].map((l) => l.paramName) : [], o = (l) => a.some((s) => l.currentParams[s] !== l.nextParams[s]);
    if (t.shouldRevalidate) {
      let l = t.shouldRevalidate;
      return (s) => l({ ...s, defaultShouldRevalidate: o(s) });
    } else return (l) => o(l);
  }
  return t.shouldRevalidate;
}
function iS(e6, t, r) {
  let n = false;
  return (i) => n ? t ? t(i) : i.defaultShouldRevalidate : (n = true, r.has(e6));
}
async function aS(e6, t) {
  let r = H2(e6, t), n = QR(e6), i = await r;
  return await Promise.all([n, V2(e6, i)]), { Component: K2(i), ErrorBoundary: i.ErrorBoundary, clientMiddleware: i.clientMiddleware, clientAction: i.clientAction, clientLoader: i.clientLoader, handle: i.handle, links: i.links, meta: i.meta, shouldRevalidate: i.shouldRevalidate };
}
function K2(e6) {
  if (e6.default == null) return;
  if (!(typeof e6.default == "object" && Object.keys(e6.default).length === 0)) return e6.default;
}
function li(e6, t, r, n) {
  return n && e6 !== "root" || t != null && (t.hydrate === true || r !== true);
}
var Xu = /* @__PURE__ */ new Set();
var oS = 1e3;
var ec = /* @__PURE__ */ new Set();
var Ec = 7680;
function X2(e6) {
  let t = /* @__PURE__ */ new Set();
  return e6.forEach((r) => {
    r.startsWith("/") || (r = `/${r}`);
    for (let n = 1; n < r.length; n++) r[n] === "/" && t.add(r.slice(0, n));
    t.add(r);
  }), Array.from(t);
}
function Xp(e6, t) {
  return e6.mode === "lazy" && t === true;
}
function lS({ sri: e6, ...t }, r) {
  let n = new Set(r.state.matches.map((l) => l.route.id)), i = r.state.location.pathname.split("/").filter(Boolean), a = ["/"];
  for (i.pop(); i.length > 0; ) a.push(`/${i.join("/")}`), i.pop();
  a.forEach((l) => {
    let s = St(r.routes, l, r.basename || "/", false, r.branches);
    s && s.forEach((u) => n.add(u.route.id));
  });
  let o = [...n].reduce((l, s) => Object.assign(l, { [s]: t.routes[s] }), {});
  return { ...t, routes: o, sri: e6 ? true : void 0 };
}
function Rc(e6, t, r, n, i, a, o) {
  if (Xp(i, n)) return async ({ path: l, patch: s, signal: u, fetcherKey: c }) => {
    if (ec.has(l)) return;
    let { state: d } = e6();
    await Q2([l], c ? window.location.href : He(d.navigation.location || d.location), t, r, n, a, o, i.manifestPath, s, u);
  };
}
function Sc(e6, t, r, n, i, a) {
  q2.useEffect(() => {
    if (!Xp(i, n) || window.navigator?.connection?.saveData === true) return;
    function o(c) {
      let d = c.tagName === "FORM" ? c.getAttribute("action") : c.getAttribute("href");
      if (!d) return;
      let f = c.tagName === "A" ? c.pathname : new URL(d, window.location.origin).pathname;
      ec.has(f) || Xu.add(f);
    }
    async function l() {
      document.querySelectorAll("a[data-discover], form[data-discover]").forEach(o);
      let c = Array.from(Xu.keys()).filter((d) => ec.has(d) ? (Xu.delete(d), false) : true);
      if (c.length !== 0) try {
        await Q2(c, null, t, r, n, a, e6.basename, i.manifestPath, e6.patchRoutes);
      } catch (d) {
        console.error("Failed to fetch manifest patches", d);
      }
    }
    let s = uS(l, 100);
    l();
    let u = new MutationObserver(() => s());
    return u.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-discover", "href", "action"] }), () => u.disconnect();
  }, [n, a, t, r, e6, i]);
}
function Qp(e6, t) {
  let r = e6 || "/__manifest";
  return t == null ? r : nr([t, r]);
}
var np = "react-router-manifest-version";
async function Q2(e6, t, r, n, i, a, o, l, s, u) {
  e6 = X2(e6);
  let c = new URLSearchParams();
  c.set("paths", e6.sort().join(",")), c.set("version", r.version);
  let d = new URL(Qp(l, o), window.location.origin);
  if (d.search = c.toString(), d.toString().length > Ec) {
    Xu.clear();
    return;
  }
  let f;
  try {
    let g = await fetch(d, { signal: u });
    if (g.ok) {
      if (g.status === 204 && g.headers.has("X-Remix-Reload-Document")) {
        if (!t) {
          console.warn("Detected a manifest version mismatch during eager route discovery. The next navigation/fetch to an undiscovered route will result in a new document navigation to sync up with the latest manifest.");
          return;
        }
        try {
          if (sessionStorage.getItem(np) === r.version) {
            console.error("Unable to discover routes due to manifest version mismatch.");
            return;
          }
          sessionStorage.setItem(np, r.version);
        } catch {
        }
        window.location.href = t, console.warn("Detected manifest version mismatch, reloading..."), await new Promise(() => {
        });
      } else if (g.status >= 400) throw new Error(await g.text());
    } else throw new Error(`${g.status} ${g.statusText}`);
    try {
      sessionStorage.removeItem(np);
    } catch {
    }
    f = await g.json();
  } catch (g) {
    if (u?.aborted) return;
    throw g;
  }
  let p = new Set(Object.keys(r.routes)), v = Object.values(f).reduce((g, m) => (m && !p.has(m.id) && (g[m.id] = m), g), {});
  Object.assign(r.routes, v), e6.forEach((g) => sS(g, ec));
  let y = /* @__PURE__ */ new Set();
  Object.values(v).forEach((g) => {
    g && (!g.parentId || !v[g.parentId]) && y.add(g.parentId);
  }), y.forEach((g) => s(g || null, Gi(v, n, null, i, a, g)));
}
function sS(e6, t) {
  if (t.size >= oS) {
    let r = t.values().next().value;
    t.delete(r);
  }
  t.add(e6);
}
function uS(e6, t) {
  let r;
  return (...n) => {
    window.clearTimeout(r), r = window.setTimeout(() => e6(...n), t);
  };
}
function Cc() {
  let e6 = K.useContext(Tr);
  return Ct(e6, "You must render this element inside a <DataRouterContext.Provider> element"), e6;
}
function Dc() {
  let e6 = K.useContext(Kr);
  return Ct(e6, "You must render this element inside a <DataRouterStateContext.Provider> element"), e6;
}
var xr = K.createContext(void 0);
xr.displayName = "FrameworkContext";
function Qr() {
  let e6 = K.useContext(xr);
  return Ct(e6, "You must render this element inside a <HydratedRouter> element"), e6;
}
function cS(e6, t) {
  let r = K.useContext(xr), [n, i] = K.useState(false), [a, o] = K.useState(false), { onFocus: l, onBlur: s, onMouseEnter: u, onMouseLeave: c, onTouchStart: d } = t, f = K.useRef(null);
  K.useEffect(() => {
    if (e6 === "render" && o(true), e6 === "viewport") {
      let y = (m) => {
        m.forEach((h) => {
          o(h.isIntersecting);
        });
      }, g = new IntersectionObserver(y, { threshold: 0.5 });
      return f.current && g.observe(f.current), () => {
        g.disconnect();
      };
    }
  }, [e6]), K.useEffect(() => {
    if (n) {
      let y = setTimeout(() => {
        o(true);
      }, 100);
      return () => {
        clearTimeout(y);
      };
    }
  }, [n]);
  let p = () => {
    i(true);
  }, v = () => {
    i(false), o(false);
  };
  return r ? e6 !== "intent" ? [a, f, {}] : [a, f, { onFocus: gl(l, p), onBlur: gl(s, v), onMouseEnter: gl(u, p), onMouseLeave: gl(c, v), onTouchStart: gl(d, p) }] : [false, f, {}];
}
function gl(e6, t) {
  return (r) => {
    e6 && e6(r), r.defaultPrevented || t(r);
  };
}
function Zp(e6, t, r) {
  if (r && !tc) return [e6[0]];
  if (t) {
    let n = e6.findIndex((i) => t[i.route.id] !== void 0);
    return e6.slice(0, n + 1);
  }
  return e6;
}
var mw = "data-react-router-critical-css";
function Z2({ nonce: e6, crossOrigin: t }) {
  let { isSpaMode: r, manifest: n, routeModules: i, criticalCss: a, nonce: o } = Qr(), { errors: l, matches: s } = Dc(), u = Zp(s, l, r), c = K.useMemo(() => XR(u, i, n), [u, i, n]);
  return e6 == null && o && (e6 = o), K.createElement(K.Fragment, null, typeof a == "string" ? K.createElement("style", { [mw]: "", nonce: e6, dangerouslySetInnerHTML: { __html: a } }) : null, typeof a == "object" ? K.createElement("link", { [mw]: "", rel: "stylesheet", href: a.href, nonce: e6, crossOrigin: t }) : null, c.map(({ key: d, link: f }) => Yp(f) ? K.createElement(Nc, { key: d, nonce: e6, ...f, crossOrigin: f.crossOrigin ?? t }) : K.createElement("link", { key: d, nonce: e6, ...f, crossOrigin: f.crossOrigin ?? t })));
}
function Nc({ page: e6, ...t }) {
  let r = Lp(), { nonce: n } = Qr(), { router: i } = Cc(), a = K.useMemo(() => Ja(i.routes, e6, i.basename), [i.routes, e6, i.basename]);
  return a ? (t.nonce == null && n && (t = { ...t, nonce: n }), r ? K.createElement(fS, { page: e6, matches: a, ...t }) : K.createElement(hS, { page: e6, matches: a, ...t })) : null;
}
function dS(e6) {
  let { manifest: t, routeModules: r } = Qr(), [n, i] = K.useState([]);
  return K.useEffect(() => {
    let a = false;
    return JR(e6, t, r).then((o) => {
      a || i(o);
    }), () => {
      a = true;
    };
  }, [e6, t, r]), n;
}
function fS({ page: e6, matches: t, ...r }) {
  let n = Ke(), { future: i } = Qr(), { basename: a } = Cc(), o = K.useMemo(() => {
    if (e6 === n.pathname + n.search + n.hash) return [];
    let l = bc(e6, a, i.v8_trailingSlashAwareDataRequests, "rsc"), s = false, u = [];
    for (let c of t) typeof c.route.shouldRevalidate == "function" ? s = true : u.push(c.route.id);
    return s && u.length > 0 && l.searchParams.set("_routes", u.join(",")), [l.pathname + l.search];
  }, [a, i.v8_trailingSlashAwareDataRequests, e6, n, t]);
  return K.createElement(K.Fragment, null, o.map((l) => K.createElement("link", { key: l, rel: "prefetch", as: "fetch", href: l, ...r })));
}
function hS({ page: e6, matches: t, ...r }) {
  let n = Ke(), { future: i, manifest: a, routeModules: o } = Qr(), { basename: l } = Cc(), { loaderData: s, matches: u } = Dc(), c = K.useMemo(() => hw(e6, t, u, a, n, "data"), [e6, t, u, a, n]), d = K.useMemo(() => hw(e6, t, u, a, n, "assets"), [e6, t, u, a, n]), f = K.useMemo(() => {
    if (e6 === n.pathname + n.search + n.hash) return [];
    let y = /* @__PURE__ */ new Set(), g = false;
    if (t.forEach((h) => {
      let w = a.routes[h.route.id];
      !w || !w.hasLoader || (!c.some((b) => b.route.id === h.route.id) && h.route.id in s && o[h.route.id]?.shouldRevalidate || w.hasClientLoader ? g = true : y.add(h.route.id));
    }), y.size === 0) return [];
    let m = bc(e6, l, i.v8_trailingSlashAwareDataRequests, "data");
    return g && y.size > 0 && m.searchParams.set("_routes", t.filter((h) => y.has(h.route.id)).map((h) => h.route.id).join(",")), [m.pathname + m.search];
  }, [l, i.v8_trailingSlashAwareDataRequests, s, n, a, c, t, e6, o]), p = K.useMemo(() => qp(d, a), [d, a]), v = dS(d);
  return K.createElement(K.Fragment, null, f.map((y) => K.createElement("link", { key: y, rel: "prefetch", as: "fetch", href: y, ...r })), p.map((y) => K.createElement("link", { key: y, rel: "modulepreload", href: y, ...r })), v.map(({ key: y, link: g }) => K.createElement("link", { key: y, nonce: r.nonce, ...g, crossOrigin: g.crossOrigin ?? r.crossOrigin })));
}
function J2() {
  let { isSpaMode: e6, routeModules: t } = Qr(), { errors: r, matches: n, loaderData: i } = Dc(), a = Ke(), o = Zp(n, r, e6), l = null;
  r && (l = r[o[o.length - 1].route.id]);
  let s = [], u = null, c = [];
  for (let d = 0; d < o.length; d++) {
    let f = o[d], p = f.route.id, v = i[p], y = f.params, g = t[p], m = [], h = { id: p, data: v, loaderData: v, meta: [], params: f.params, pathname: f.pathname, handle: f.route.handle, error: l };
    if (c[d] = h, g?.meta ? m = typeof g.meta == "function" ? g.meta({ data: v, loaderData: v, params: y, location: a, matches: c, error: l }) : Array.isArray(g.meta) ? [...g.meta] : g.meta : u && (m = [...u]), m = m || [], !Array.isArray(m)) throw new Error("The route at " + f.route.path + ` returns an invalid value. All route meta functions must return an array of meta objects.

To reference the meta function API, see https://reactrouter.com/start/framework/route-module#meta`);
    h.meta = m, c[d] = h, s = [...m], u = s;
  }
  return K.createElement(K.Fragment, null, s.flat().map((d) => {
    if (!d) return null;
    if ("tagName" in d) {
      let { tagName: f, ...p } = d;
      return pS(f) ? K.createElement(f, { key: JSON.stringify(p), ...p }) : (console.warn(`A meta object uses an invalid tagName: ${f}. Expected either 'link' or 'meta'`), null);
    }
    if ("title" in d) return K.createElement("title", { key: "title" }, String(d.title));
    if ("charset" in d && (d.charSet ?? (d.charSet = d.charset), delete d.charset), "charSet" in d && d.charSet != null) return typeof d.charSet == "string" ? K.createElement("meta", { key: "charSet", charSet: d.charSet }) : null;
    if ("script:ld+json" in d) try {
      let f = JSON.stringify(d["script:ld+json"]);
      return K.createElement("script", { key: `script:ld+json:${f}`, type: "application/ld+json", dangerouslySetInnerHTML: { __html: bn(f) } });
    } catch {
      return null;
    }
    return K.createElement("meta", { key: JSON.stringify(d), ...d });
  }));
}
function pS(e6) {
  return typeof e6 == "string" && /^(meta|link)$/.test(e6);
}
var tc = false;
function ex() {
  tc = true;
}
function Jp(e6) {
  let { manifest: t, serverHandoffString: r, isSpaMode: n, renderMeta: i, routeDiscovery: a, ssr: o, nonce: l } = Qr(), { router: s, static: u, staticContext: c } = Cc(), { matches: d } = Dc(), f = Lp(), p = Xp(a, o);
  e6.nonce == null && l && (e6 = { ...e6, nonce: l }), i && (i.didRenderScripts = true);
  let v = Zp(d, null, n);
  K.useEffect(() => {
    ex();
  }, []);
  let y = K.useMemo(() => {
    if (f) return null;
    let w = c ? `window.__reactRouterContext = ${r};window.__reactRouterContext.stream = new ReadableStream({start(controller){window.__reactRouterContext.streamController = controller;}}).pipeThrough(new TextEncoderStream());` : " ", b = u ? `${t.hmr?.runtime ? `import ${JSON.stringify(t.hmr.runtime)};` : ""}${p ? "" : `import ${JSON.stringify(t.url)}`};
${v.map((k, L) => {
      let D = `route${L}`, x = t.routes[k.route.id];
      Ct(x, `Route ${k.route.id} not found in manifest`);
      let { clientActionModule: S, clientLoaderModule: N, clientMiddlewareModule: A, hydrateFallbackModule: P, module: _ } = x, I = [...S ? [{ module: S, varName: `${D}_clientAction` }] : [], ...N ? [{ module: N, varName: `${D}_clientLoader` }] : [], ...A ? [{ module: A, varName: `${D}_clientMiddleware` }] : [], ...P ? [{ module: P, varName: `${D}_HydrateFallback` }] : [], { module: _, varName: `${D}_main` }];
      if (I.length === 1) return `import * as ${D} from ${JSON.stringify(_)};`;
      let re = I.map((oe) => `import * as ${oe.varName} from "${oe.module}";`).join(`
`), Q = `const ${D} = {${I.map((oe) => `...${oe.varName}`).join(",")}};`;
      return [re, Q].join(`
`);
    }).join(`
`)}
  ${p ? `window.__reactRouterManifest = ${JSON.stringify(lS(t, s), null, 2)};` : ""}
  window.__reactRouterRouteModules = {${v.map((k, L) => `${JSON.stringify(k.route.id)}:route${L}`).join(",")}};

import(${JSON.stringify(t.entry.module)});` : " ";
    return K.createElement(K.Fragment, null, K.createElement("script", { ...e6, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: w }, type: void 0 }), K.createElement("script", { ...e6, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: b }, type: "module", async: true }));
  }, []), g = tc || f ? [] : [...new Set(t.entry.imports.concat(qp(v, t, { includeHydrateFallback: true })))], m = typeof t.sri == "object" ? t.sri : {};
  return Xa(!f, "The <Scripts /> element is a no-op when using RSC and can be safely removed."), tc || f ? null : K.createElement(K.Fragment, null, typeof t.sri == "object" ? K.createElement("script", { ...e6, "rr-importmap": "", type: "importmap", suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: JSON.stringify({ integrity: m }) } }) : null, p ? null : K.createElement("link", { rel: "modulepreload", href: t.url, crossOrigin: e6.crossOrigin, integrity: m[t.url], nonce: e6.nonce, suppressHydrationWarning: true }), K.createElement("link", { rel: "modulepreload", href: t.entry.module, crossOrigin: e6.crossOrigin, integrity: m[t.entry.module], nonce: e6.nonce, suppressHydrationWarning: true }), g.map((h) => K.createElement("link", { key: h, rel: "modulepreload", href: h, crossOrigin: e6.crossOrigin, integrity: m[h], nonce: e6.nonce, suppressHydrationWarning: true })), y);
}
function mS(...e6) {
  return (t) => {
    e6.forEach((r) => {
      typeof r == "function" ? r(t) : r != null && (r.current = t);
    });
  };
}
var no = class extends at.Component {
  constructor(e6) {
    super(e6), this.state = { error: e6.error || null, location: e6.location };
  }
  static getDerivedStateFromError(e6) {
    return { error: e6 };
  }
  static getDerivedStateFromProps(e6, t) {
    return t.location !== e6.location ? { error: e6.error || null, location: e6.location } : { error: e6.error || t.error, location: t.location };
  }
  render() {
    return this.state.error ? at.createElement(tx, { error: this.state.error, isOutsideRemixApp: true }) : this.props.children;
  }
};
function tx({ error: e6, isOutsideRemixApp: t }) {
  let { nonce: r } = Qr();
  console.error(e6);
  let n = at.createElement("script", { nonce: r, dangerouslySetInnerHTML: { __html: `
        console.log(
          "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."
        );
      ` } });
  if (Be(e6)) return at.createElement(pp, { title: "Unhandled Thrown Response!" }, at.createElement("h1", { style: { fontSize: "24px" } }, e6.status, " ", e6.statusText), Gr ? n : null);
  let i;
  if (e6 instanceof Error) i = e6;
  else {
    let a = e6 == null ? "Unknown Error" : typeof e6 == "object" && "toString" in e6 ? e6.toString() : JSON.stringify(e6);
    i = new Error(a);
  }
  return at.createElement(pp, { title: "Application Error!", isOutsideRemixApp: t }, at.createElement("h1", { style: { fontSize: "24px" } }, "Application Error"), at.createElement("pre", { style: { padding: "2rem", background: "hsla(10, 50%, 50%, 0.1)", color: "red", overflow: "auto" } }, i.stack), n);
}
function pp({ title: e6, renderScripts: t, isOutsideRemixApp: r, children: n }) {
  let { routeModules: i } = Qr();
  return i.root?.Layout && !r ? n : at.createElement("html", { lang: "en" }, at.createElement("head", null, at.createElement("meta", { charSet: "utf-8" }), at.createElement("meta", { name: "viewport", content: "width=device-width,initial-scale=1,viewport-fit=cover" }), at.createElement("title", null, e6)), at.createElement("body", null, at.createElement("main", { style: { fontFamily: "system-ui, sans-serif", padding: "2rem" } }, n, t ? at.createElement(Jp, null) : null)));
}
var gS = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  gS && (window.__reactRouterVersion = "7.18.3");
} catch {
}
function rx(e6, t) {
  return Bi({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: Za({ window: t?.window }), hydrationData: t?.hydrationData || ix(), routes: e6, mapRouteProperties: Rn, hydrationRouteProperties: Yi, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, window: t?.window, instrumentations: t?.instrumentations }).initialize();
}
function nx(e6, t) {
  return Bi({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: nc({ window: t?.window }), hydrationData: t?.hydrationData || ix(), routes: e6, mapRouteProperties: Rn, hydrationRouteProperties: Yi, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, window: t?.window, instrumentations: t?.instrumentations }).initialize();
}
function ix() {
  let e6 = window?.__staticRouterHydrationData;
  return e6 && e6.errors && (e6 = { ...e6, errors: vS(e6.errors) }), e6;
}
function vS(e6) {
  if (!e6) return null;
  let t = Object.entries(e6), r = {};
  for (let [n, i] of t) if (i && i.__type === "RouteErrorResponse") r[n] = new lt(i.status, i.statusText, i.data, i.internal === true);
  else if (i && i.__type === "Error") {
    if (typeof i.__subType == "string" && kp.includes(i.__subType)) {
      let a = window[i.__subType];
      if (typeof a == "function") try {
        let o = new a(i.message);
        o.stack = "", r[n] = o;
      } catch {
      }
    }
    if (r[n] == null) {
      let a = new Error(i.message);
      a.stack = "", r[n] = a;
    }
  } else r[n] = i;
  return r;
}
function ax({ basename: e6, children: t, useTransitions: r, window: n }) {
  let i = U.useRef();
  i.current == null && (i.current = Za({ window: n, v5Compat: true }));
  let a = i.current, [o, l] = U.useState({ action: a.action, location: a.location }), s = U.useCallback((u) => {
    r === false ? l(u) : U.startTransition(() => l(u));
  }, [r]);
  return U.useLayoutEffect(() => a.listen(s), [a, s]), U.createElement(Sn, { basename: e6, children: t, location: o.location, navigationType: o.action, navigator: a, useTransitions: r });
}
function ox({ basename: e6, children: t, useTransitions: r, window: n }) {
  let i = U.useRef();
  i.current == null && (i.current = nc({ window: n, v5Compat: true }));
  let a = i.current, [o, l] = U.useState({ action: a.action, location: a.location }), s = U.useCallback((u) => {
    r === false ? l(u) : U.startTransition(() => l(u));
  }, [r]);
  return U.useLayoutEffect(() => a.listen(s), [a, s]), U.createElement(Sn, { basename: e6, children: t, location: o.location, navigationType: o.action, navigator: a, useTransitions: r });
}
function e0({ basename: e6, children: t, history: r, useTransitions: n }) {
  let [i, a] = U.useState({ action: r.action, location: r.location }), o = U.useCallback((l) => {
    n === false ? a(l) : U.startTransition(() => a(l));
  }, [n]);
  return U.useLayoutEffect(() => r.listen(o), [r, o]), U.createElement(Sn, { basename: e6, children: t, location: i.location, navigationType: i.action, navigator: r, useTransitions: n });
}
e0.displayName = "unstable_HistoryRouter";
var io = U.forwardRef(function({ onClick: t, discover: r = "render", prefetch: n = "none", relative: i, reloadDocument: a, replace: o, mask: l, state: s, target: u, to: c, preventScrollReset: d, viewTransition: f, defaultShouldRevalidate: p, ...v }, y) {
  let { basename: g, navigator: m, useTransitions: h } = U.useContext(mt), w = typeof c == "string" && Rl.test(c), b = Lw(c, g);
  c = b.to;
  let k = Pp(c, { relative: i }), L = Ke(), D = null;
  if (l) {
    let re = Cl(l, [], L.mask ? L.mask.pathname : "/", true);
    g !== "/" && (re.pathname = re.pathname === "/" ? g : nr([g, re.pathname])), D = m.createHref(re);
  }
  let [x, S, N] = cS(n, v), A = n0(c, { replace: o, mask: l, state: s, target: u, preventScrollReset: d, relative: i, viewTransition: f, defaultShouldRevalidate: p, useTransitions: h });
  function P(re) {
    t && t(re), re.defaultPrevented || A(re);
  }
  let _ = !(b.isExternal || a), I = U.createElement("a", { ...v, ...N, href: (_ ? D : void 0) || b.absoluteURL || k, onClick: _ ? P : t, ref: mS(y, S), target: u, "data-discover": !w && r === "render" ? "true" : void 0 });
  return x && !w ? U.createElement(U.Fragment, null, I, U.createElement(Nc, { page: k })) : I;
});
io.displayName = "Link";
var $l = U.forwardRef(function({ "aria-current": t = "page", caseSensitive: r = false, className: n = "", end: i = false, style: a, to: o, viewTransition: l, children: s, ...u }, c) {
  let d = Vi(o, { relative: u.relative }), f = Ke(), p = U.useContext(Kr), { navigator: v, basename: y } = U.useContext(mt), g = p != null && o0(d) && l === true, m = v.encodeLocation ? v.encodeLocation(d).pathname : d.pathname, h = f.pathname, w = p && p.navigation && p.navigation.location ? p.navigation.location.pathname : null;
  r || (h = h.toLowerCase(), w = w ? w.toLowerCase() : null, m = m.toLowerCase()), w && y && (w = Ze(w, y) || w);
  let b = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length, k = h === m || !i && h.startsWith(m) && h.charAt(b) === "/", L = w != null && (w === m || !i && w.startsWith(m) && w.charAt(m.length) === "/"), D = { isActive: k, isPending: L, isTransitioning: g }, x = k ? t : void 0, S;
  typeof n == "function" ? S = n(D) : S = [n, k ? "active" : null, L ? "pending" : null, g ? "transitioning" : null].filter(Boolean).join(" ");
  let N = typeof a == "function" ? a(D) : a;
  return U.createElement(io, { ...u, "aria-current": x, className: S, ref: c, style: N, to: o, viewTransition: l }, typeof s == "function" ? s(D) : s);
});
$l.displayName = "NavLink";
var Lc = U.forwardRef(({ discover: e6 = "render", fetcherKey: t, navigate: r, reloadDocument: n, replace: i, state: a, method: o = qu, action: l, onSubmit: s, relative: u, preventScrollReset: c, viewTransition: d, defaultShouldRevalidate: f, ...p }, v) => {
  let { useTransitions: y } = U.useContext(mt), g = Pc(), m = i0(l, { relative: u }), h = o.toLowerCase() === "get" ? "get" : "post", w = typeof l == "string" && Rl.test(l);
  return U.createElement("form", { ref: v, method: h, action: m, onSubmit: n ? s : (k) => {
    if (s && s(k), k.defaultPrevented) return;
    k.preventDefault();
    let L = k.nativeEvent.submitter, D = L?.getAttribute("formmethod") || o, x = () => g(L || k.currentTarget, { fetcherKey: t, method: D, navigate: r, replace: i, state: a, relative: u, preventScrollReset: c, viewTransition: d, defaultShouldRevalidate: f });
    y && r !== false ? U.startTransition(() => x()) : x();
  }, ...p, "data-discover": !w && e6 === "render" ? "true" : void 0 });
});
Lc.displayName = "Form";
function t0({ getKey: e6, storageKey: t, ...r }) {
  let n = U.useContext(xr), { basename: i } = U.useContext(mt), a = Ke(), o = Pl();
  a0({ getKey: e6, storageKey: t });
  let l = U.useMemo(() => {
    if (!n || !e6) return null;
    let u = gp(a, o, i, e6);
    return u !== a.key ? u : null;
  }, []);
  if (!n || n.isSpaMode) return null;
  let s = ((u, c) => {
    if (!window.history.state || !window.history.state.key) {
      let d = Math.random().toString(32).slice(2);
      window.history.replaceState({ key: d }, "");
    }
    try {
      let f = JSON.parse(sessionStorage.getItem(u) || "{}")[c || window.history.state.key];
      typeof f == "number" && window.scrollTo(0, f);
    } catch (d) {
      console.error(d), sessionStorage.removeItem(u);
    }
  }).toString();
  return r.nonce == null && n?.nonce && (r.nonce = n.nonce), U.createElement("script", { ...r, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: `(${s})(${bn(JSON.stringify(t || mp))}, ${bn(JSON.stringify(l))})` } });
}
t0.displayName = "ScrollRestoration";
function lx(e6) {
  return `${e6} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Mc(e6) {
  let t = U.useContext(Tr);
  return G(t, lx(e6)), t;
}
function r0(e6) {
  let t = U.useContext(Kr);
  return G(t, lx(e6)), t;
}
function n0(e6, { target: t, replace: r, mask: n, state: i, preventScrollReset: a, relative: o, viewTransition: l, defaultShouldRevalidate: s, useTransitions: u } = {}) {
  let c = En(), d = Ke(), f = Vi(e6, { relative: o });
  return U.useCallback((p) => {
    if (NR(p, t)) {
      p.preventDefault();
      let v = r !== void 0 ? r : He(d) === He(f), y = () => c(e6, { replace: v, mask: n, state: i, preventScrollReset: a, relative: o, viewTransition: l, defaultShouldRevalidate: s });
      u ? U.startTransition(() => y()) : y();
    }
  }, [d, c, f, r, n, i, t, e6, a, o, l, s, u]);
}
function sx(e6) {
  Re(typeof URLSearchParams < "u", "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");
  let t = U.useRef(kl(e6)), r = U.useRef(false), n = Ke(), i = U.useMemo(() => LR(n.search, r.current ? null : t.current), [n.search]), a = En(), o = U.useCallback((l, s) => {
    let u = kl(typeof l == "function" ? l(new URLSearchParams(i)) : l);
    r.current = true, a("?" + u, s);
  }, [a, i]);
  return [i, o];
}
var yS = 0;
var wS = () => `__${String(++yS)}__`;
function Pc() {
  let { router: e6 } = Mc("useSubmit"), { basename: t } = U.useContext(mt), r = pR(), n = e6.fetch, i = e6.navigate;
  return U.useCallback(async (a, o = {}) => {
    let { action: l, method: s, encType: u, formData: c, body: d } = _R(a, t);
    if (o.navigate === false) {
      let f = o.fetcherKey || wS();
      await n(f, r, o.action || l, { defaultShouldRevalidate: o.defaultShouldRevalidate, preventScrollReset: o.preventScrollReset, formData: c, body: d, formMethod: o.method || s, formEncType: o.encType || u, flushSync: o.flushSync });
    } else await i(o.action || l, { defaultShouldRevalidate: o.defaultShouldRevalidate, preventScrollReset: o.preventScrollReset, formData: c, body: d, formMethod: o.method || s, formEncType: o.encType || u, replace: o.replace, state: o.state, fromRouteId: r, flushSync: o.flushSync, viewTransition: o.viewTransition });
  }, [n, i, t, r]);
}
function i0(e6, { relative: t } = {}) {
  let { basename: r } = U.useContext(mt), n = U.useContext(It);
  G(n, "useFormAction must be used inside a RouteContext");
  let [i] = n.matches.slice(-1), a = { ...Vi(e6 || ".", { relative: t }) }, o = Ke();
  if (e6 == null) {
    a.search = o.search;
    let l = new URLSearchParams(a.search), s = l.getAll("index");
    if (s.some((c) => c === "")) {
      l.delete("index"), s.filter((d) => d).forEach((d) => l.append("index", d));
      let c = l.toString();
      a.search = c ? `?${c}` : "";
    }
  }
  return (!e6 || e6 === ".") && i.route.index && (a.search = a.search ? a.search.replace(/^\?/, "?index&") : "?index"), r !== "/" && (a.pathname = a.pathname === "/" ? r : nr([r, a.pathname])), He(a);
}
function ux({ key: e6 } = {}) {
  let { router: t } = Mc("useFetcher"), r = r0("useFetcher"), n = U.useContext(to), i = U.useContext(It), a = i.matches[i.matches.length - 1]?.route.id;
  G(n, "useFetcher must be used inside a FetchersContext"), G(i, "useFetcher must be used inside a RouteContext"), G(a != null, 'useFetcher can only be used on routes that contain a unique "id"');
  let o = U.useId(), [l, s] = U.useState(e6 || o);
  e6 && e6 !== l && s(e6);
  let { deleteFetcher: u, getFetcher: c, resetFetcher: d, fetch: f } = t;
  U.useEffect(() => (c(l), () => u(l)), [u, c, l]);
  let p = U.useCallback(async (k, L) => {
    G(a, "No routeId available for fetcher.load()"), await f(l, a, k, L);
  }, [l, a, f]), v = Pc(), y = U.useCallback(async (k, L) => {
    await v(k, { ...L, navigate: false, fetcherKey: l });
  }, [l, v]), g = U.useCallback((k) => d(l, k), [d, l]), m = U.useMemo(() => {
    let k = U.forwardRef((L, D) => U.createElement(Lc, { ...L, navigate: false, fetcherKey: l, ref: D }));
    return k.displayName = "fetcher.Form", k;
  }, [l]), h = r.fetchers.get(l) || Dl, w = n.get(l);
  return U.useMemo(() => ({ Form: m, submit: y, load: p, reset: g, ...h, data: w }), [m, y, p, g, h, w]);
}
function cx() {
  let e6 = r0("useFetchers");
  return U.useMemo(() => Array.from(e6.fetchers.entries()).map(([t, r]) => ({ ...r, key: t })), [e6.fetchers]);
}
var mp = "react-router-scroll-positions";
var Yu = {};
function gp(e6, t, r, n) {
  let i = null;
  return n && (r !== "/" ? i = n({ ...e6, pathname: Ze(e6.pathname, r) || e6.pathname }, t) : i = n(e6, t)), i == null && (i = e6.key), i;
}
function a0({ getKey: e6, storageKey: t } = {}) {
  let { router: r } = Mc("useScrollRestoration"), { restoreScrollPosition: n, preventScrollReset: i } = r0("useScrollRestoration"), { basename: a } = U.useContext(mt), o = Ke(), l = Pl(), s = $p();
  U.useEffect(() => (window.history.scrollRestoration = "manual", () => {
    window.history.scrollRestoration = "auto";
  }), []), xS(U.useCallback(() => {
    if (s.state === "idle") {
      let u = gp(o, l, a, e6);
      Yu[u] = window.scrollY;
    }
    try {
      sessionStorage.setItem(t || mp, JSON.stringify(Yu));
    } catch (u) {
      Re(false, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${u}).`);
    }
    window.history.scrollRestoration = "auto";
  }, [s.state, e6, a, o, l, t])), typeof document < "u" && (U.useLayoutEffect(() => {
    try {
      let u = sessionStorage.getItem(t || mp);
      u && (Yu = JSON.parse(u));
    } catch {
    }
  }, [t]), U.useLayoutEffect(() => {
    let u = r?.enableScrollRestoration(Yu, () => window.scrollY, e6 ? (c, d) => gp(c, d, a, e6) : void 0);
    return () => u && u();
  }, [r, a, e6]), U.useLayoutEffect(() => {
    if (n !== false) {
      if (typeof n == "number") {
        window.scrollTo(0, n);
        return;
      }
      try {
        if (o.hash) {
          let u = document.getElementById(decodeURIComponent(o.hash.slice(1)));
          if (u) {
            u.scrollIntoView();
            return;
          }
        }
      } catch {
        Re(false, `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`);
      }
      i !== true && window.scrollTo(0, 0);
    }
  }, [o, n, i]));
}
function dx(e6, t) {
  let { capture: r } = t || {};
  U.useEffect(() => {
    let n = r != null ? { capture: r } : void 0;
    return window.addEventListener("beforeunload", e6, n), () => {
      window.removeEventListener("beforeunload", e6, n);
    };
  }, [e6, r]);
}
function xS(e6, t) {
  let { capture: r } = t || {};
  U.useEffect(() => {
    let n = r != null ? { capture: r } : void 0;
    return window.addEventListener("pagehide", e6, n), () => {
      window.removeEventListener("pagehide", e6, n);
    };
  }, [e6, r]);
}
function fx({ when: e6, message: t }) {
  let r = Op(e6);
  U.useEffect(() => {
    r.state === "blocked" && (window.confirm(t) ? setTimeout(r.proceed, 0) : r.reset());
  }, [r, t]), U.useEffect(() => {
    r.state === "blocked" && !e6 && r.reset();
  }, [r, e6]);
}
function o0(e6, { relative: t } = {}) {
  let r = U.useContext(eo);
  G(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
  let { basename: n } = Mc("useViewTransitionState"), i = Vi(e6, { relative: t });
  if (!r.isTransitioning) return false;
  let a = Ze(r.currentLocation.pathname, n) || r.currentLocation.pathname, o = Ze(r.nextLocation.pathname, n) || r.nextLocation.pathname;
  return Ui(i.pathname, o) != null || Ui(i.pathname, a) != null;
}
function hx({ basename: e6, children: t, location: r = "/" }) {
  typeof r == "string" && (r = Dt(r));
  let n = "POP", i = { pathname: r.pathname || "/", search: r.search || "", hash: r.hash || "", state: r.state != null ? r.state : null, key: r.key || "default", mask: void 0 }, a = px();
  return mr.createElement(Sn, { basename: e6, children: t, location: i, navigationType: n, navigator: a, static: true, useTransitions: false });
}
function zl({ context: e6, router: t, hydrate: r = true, nonce: n }) {
  G(t && e6, "You must provide `router` and `context` to <StaticRouterProvider>");
  let i = { router: t, navigator: px(), static: true, staticContext: e6, basename: e6.basename || "/" }, a = /* @__PURE__ */ new Map(), o = "";
  if (r !== false) {
    let s = { loaderData: e6.loaderData, actionData: e6.actionData, errors: bS(e6.errors) };
    o = `window.__staticRouterHydrationData = JSON.parse(${bn(JSON.stringify(JSON.stringify(s)))});`;
  }
  let { state: l } = i.router;
  return mr.createElement(mr.Fragment, null, mr.createElement(Tr.Provider, { value: i }, mr.createElement(Kr.Provider, { value: l }, mr.createElement(to.Provider, { value: a }, mr.createElement(eo.Provider, { value: { isTransitioning: false } }, mr.createElement(Sn, { basename: i.basename, location: l.location, navigationType: l.historyAction, navigator: i.navigator, static: i.static, useTransitions: false }, mr.createElement(y2, { manifest: t.manifest, routes: t.routes, future: t.future, state: l, isStatic: true })))))), o ? mr.createElement("script", { suppressHydrationWarning: true, nonce: n, dangerouslySetInnerHTML: { __html: o } }) : null);
}
function bS(e6) {
  if (!e6) return null;
  let t = Object.entries(e6), r = {};
  for (let [n, i] of t) Be(i) ? r[n] = { ...i, __type: "RouteErrorResponse" } : i instanceof Error ? r[n] = { message: i.message, __type: "Error", ...i.name !== "Error" ? { __subType: i.name } : {} } : r[n] = i;
  return r;
}
function px() {
  return { createHref: gx, encodeLocation: vx, push(e6) {
    throw new Error(`You cannot use navigator.push() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(e6)})\` somewhere in your app.`);
  }, replace(e6) {
    throw new Error(`You cannot use navigator.replace() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(e6)}, { replace: true })\` somewhere in your app.`);
  }, go(e6) {
    throw new Error(`You cannot use navigator.go() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${e6})\` somewhere in your app.`);
  }, back() {
    throw new Error("You cannot use navigator.back() on the server because it is a stateless environment.");
  }, forward() {
    throw new Error("You cannot use navigator.forward() on the server because it is a stateless environment.");
  } };
}
function mx(e6, t) {
  return Rp(e6, { ...t, mapRouteProperties: Rn });
}
function Ol(e6, t, r = {}) {
  let n = {}, i = xn(e6, Rn, void 0, n), a = t.matches.map((l) => {
    let s = n[l.route.id] || l.route;
    return { ...l, route: s };
  }), o = (l) => `You cannot use router.${l}() on the server because it is a stateless environment`;
  return { get basename() {
    return t.basename;
  }, get future() {
    return { v8_middleware: false, v8_passThroughRequests: false, v8_trailingSlashAwareDataRequests: false, ...r?.future };
  }, get state() {
    return { historyAction: "POP", location: t.location, matches: a, loaderData: t.loaderData, actionData: t.actionData, errors: t.errors, initialized: true, renderFallback: false, navigation: Ba, restoreScrollPosition: null, preventScrollReset: false, revalidation: "idle", fetchers: /* @__PURE__ */ new Map(), blockers: /* @__PURE__ */ new Map() };
  }, get routes() {
    return i;
  }, get branches() {
    return r.branches;
  }, get manifest() {
    return n;
  }, get window() {
  }, initialize() {
    throw o("initialize");
  }, subscribe() {
    throw o("subscribe");
  }, enableScrollRestoration() {
    throw o("enableScrollRestoration");
  }, navigate() {
    throw o("navigate");
  }, fetch() {
    throw o("fetch");
  }, revalidate() {
    throw o("revalidate");
  }, createHref: gx, encodeLocation: vx, getFetcher() {
    return Dl;
  }, deleteFetcher() {
    throw o("deleteFetcher");
  }, resetFetcher() {
    throw o("resetFetcher");
  }, dispose() {
    throw o("dispose");
  }, getBlocker() {
    return gn;
  }, deleteBlocker() {
    throw o("deleteBlocker");
  }, patchRoutes() {
    throw o("patchRoutes");
  }, _internalFetchControllers: /* @__PURE__ */ new Map(), _internalSetRoutes() {
    throw o("_internalSetRoutes");
  }, _internalSetStateDoNotUseOrYouWillBreakYourApp() {
    throw o("_internalSetStateDoNotUseOrYouWillBreakYourApp");
  } };
}
function gx(e6) {
  return typeof e6 == "string" ? e6 : He(e6);
}
function vx(e6) {
  let t = typeof e6 == "string" ? e6 : He(e6);
  t = t.replace(/ $/, "%20");
  let r = Rl.test(t) ? new URL(t) : new URL(t, "http://localhost");
  return { pathname: r.pathname, search: r.search, hash: r.hash };
}
var Fr = j(te(), 1);
var oo = j(te(), 1);
var $c = j(kx(), 1);
var Yx = j(Rx(), 1);
var ao = j(te(), 1);
var gt = j(te(), 1);
function $x({ context: e6, url: t, nonce: r }) {
  typeof t == "string" && (t = new URL(t));
  let { manifest: n, routeModules: i, criticalCss: a, serverHandoffString: o } = e6, l = Kp(n.routes, i, e6.future, e6.isSpaMode);
  e6.staticHandlerContext.loaderData = { ...e6.staticHandlerContext.loaderData };
  for (let u of e6.staticHandlerContext.matches) {
    let c = u.route.id, d = i[c], f = e6.manifest.routes[c];
    d && f && li(c, d.clientLoader, f.hasLoader, e6.isSpaMode) && (d.HydrateFallback || !f.hasLoader) && delete e6.staticHandlerContext.loaderData[c];
  }
  let s = Ol(l, e6.staticHandlerContext, { branches: e6.branches });
  return Fr.createElement(Fr.Fragment, null, Fr.createElement(xr.Provider, { value: { manifest: n, routeModules: i, criticalCss: a, serverHandoffString: o, future: e6.future, ssr: e6.ssr, isSpaMode: e6.isSpaMode, routeDiscovery: e6.routeDiscovery, nonce: r, serializeError: e6.serializeError, renderMeta: e6.renderMeta } }, Fr.createElement(no, { location: s.state.location }, Fr.createElement(zl, { router: s, context: e6.staticHandlerContext, hydrate: false }))), e6.serverHandoffStream ? Fr.createElement(Fr.Suspense, null, Fr.createElement(Wp, { context: e6, identifier: 0, reader: e6.serverHandoffStream.getReader(), textDecoder: new TextDecoder(), nonce: r })) : null);
}
function zx(e6, t) {
  return function({ initialEntries: n, initialIndex: i, hydrationData: a, future: o }) {
    let l = oo.useRef(), s = oo.useRef();
    if (l.current == null) {
      s.current = { future: { v8_passThroughRequests: o?.v8_passThroughRequests === true, v8_middleware: o?.v8_middleware === true, v8_trailingSlashAwareDataRequests: o?.v8_trailingSlashAwareDataRequests === true }, manifest: { routes: {}, entry: { imports: [], module: "" }, url: "", version: "" }, routeModules: {}, ssr: false, isSpaMode: false, routeDiscovery: { mode: "lazy", manifestPath: "/__manifest" } };
      let u = Ox(xn(e6, (c) => c), t !== void 0 ? t : o?.v8_middleware ? new yr() : {}, s.current.manifest, s.current.routeModules);
      l.current = dc(u, { initialEntries: n, initialIndex: i, hydrationData: a });
    }
    return oo.createElement(xr.Provider, { value: s.current }, oo.createElement(Tl, { router: l.current }));
  };
}
function Ox(e6, t, r, n, i) {
  return e6.map((a) => {
    if (!a.id) throw new Error("Expected a route.id in react-router processRoutes() function");
    let o = { id: a.id, path: a.path, index: a.index, Component: a.Component ? mc(a.Component) : void 0, HydrateFallback: a.HydrateFallback ? gc(a.HydrateFallback) : void 0, ErrorBoundary: a.ErrorBoundary ? vc(a.ErrorBoundary) : void 0, action: a.action ? (s) => a.action({ ...s, context: t }) : void 0, loader: a.loader ? (s) => a.loader({ ...s, context: t }) : void 0, middleware: a.middleware ? a.middleware.map((s) => (...u) => s({ ...u[0], context: t }, u[1])) : void 0, handle: a.handle, shouldRevalidate: a.shouldRevalidate }, l = { id: a.id, path: a.path, index: a.index, parentId: i, hasAction: a.action != null, hasLoader: a.loader != null, hasClientAction: false, hasClientLoader: false, hasClientMiddleware: false, hasErrorBoundary: a.ErrorBoundary != null, module: "build/stub-path-to-module.js", clientActionModule: void 0, clientLoaderModule: void 0, clientMiddlewareModule: void 0, hydrateFallbackModule: void 0 };
    return r.routes[o.id] = l, n[a.id] = { default: o.Component || hc, ErrorBoundary: o.ErrorBoundary || void 0, handle: a.handle, links: a.links, meta: a.meta, shouldRevalidate: a.shouldRevalidate }, a.children && (o.children = Ox(a.children, t, r, n, o.id)), o;
  });
}
var y0 = new TextEncoder();
var _S = async (e6, t) => {
  let r = y0.encode(e6), n = await Ix(t, ["sign"]), i = await crypto.subtle.sign("HMAC", n, r), a = btoa(String.fromCharCode(...new Uint8Array(i))).replace(/=+$/, "");
  return e6 + "." + a;
};
var AS = async (e6, t) => {
  let r = e6.lastIndexOf("."), n = e6.slice(0, r), i = e6.slice(r + 1), a = y0.encode(n), o = await Ix(t, ["verify"]);
  try {
    let l = TS(atob(i));
    return await crypto.subtle.verify("HMAC", o, l, a) ? n : false;
  } catch {
    return false;
  }
};
var Ix = async (e6, t) => crypto.subtle.importKey("raw", y0.encode(e6), { name: "HMAC", hash: "SHA-256" }, false, t);
function TS(e6) {
  let t = new Uint8Array(e6.length);
  for (let r = 0; r < e6.length; r++) t[r] = e6.charCodeAt(r);
  return t;
}
var zc = (e6, t = {}) => {
  let { secrets: r = [], ...n } = { path: "/", sameSite: "lax", ...t };
  return jS(e6, n.expires), { get name() {
    return e6;
  }, get isSigned() {
    return r.length > 0;
  }, get expires() {
    return typeof n.maxAge < "u" ? new Date(Date.now() + n.maxAge * 1e3) : n.expires;
  }, async parse(i, a) {
    if (!i) return null;
    let o = (0, $c.parse)(i, { ...n, ...a });
    if (e6 in o) {
      let l = o[e6];
      return typeof l == "string" && l !== "" ? await $S(l, r) : "";
    } else return null;
  }, async serialize(i, a) {
    return (0, $c.serialize)(e6, i === "" ? "" : await FS(i, r), { ...n, ...a });
  } };
};
var Oc = (e6) => e6 != null && typeof e6.name == "string" && typeof e6.isSigned == "boolean" && typeof e6.parse == "function" && typeof e6.serialize == "function";
async function FS(e6, t) {
  let r = zS(e6);
  return t.length > 0 && (r = await _S(r, t[0])), r;
}
async function $S(e6, t) {
  if (t.length > 0) {
    for (let r of t) {
      let n = await AS(e6, r);
      if (n !== false) return Sx(n);
    }
    return null;
  }
  return Sx(e6);
}
function zS(e6) {
  return btoa(IS(encodeURIComponent(JSON.stringify(e6))));
}
function Sx(e6) {
  try {
    return JSON.parse(decodeURIComponent(OS(atob(e6))));
  } catch {
    return {};
  }
}
function OS(e6) {
  let t = e6.toString(), r = "", n = 0, i, a;
  for (; n < t.length; ) i = t.charAt(n++), /[\w*+\-./@]/.exec(i) ? r += i : (a = i.charCodeAt(0), a < 256 ? r += "%" + Cx(a, 2) : r += "%u" + Cx(a, 4).toUpperCase());
  return r;
}
function Cx(e6, t) {
  let r = e6.toString(16);
  for (; r.length < t; ) r = "0" + r;
  return r;
}
function IS(e6) {
  let t = e6.toString(), r = "", n = 0, i, a;
  for (; n < t.length; ) {
    if (i = t.charAt(n++), i === "%") {
      if (t.charAt(n) === "u") {
        if (a = t.slice(n + 1, n + 5), /^[\da-f]{4}$/i.exec(a)) {
          r += String.fromCharCode(parseInt(a, 16)), n += 5;
          continue;
        }
      } else if (a = t.slice(n, n + 2), /^[\da-f]{2}$/i.exec(a)) {
        r += String.fromCharCode(parseInt(a, 16)), n += 2;
        continue;
      }
    }
    r += i;
  }
  return r;
}
function jS(e6, t) {
  Xa(!t, `The "${e6}" cookie has an "expires" property set. This will cause the expires value to not be updated when the session is committed. Instead, you should set the expires value when serializing the cookie. You can use \`commitSession(session, { expires })\` if using a session storage object, or \`cookie.serialize("value", { expires })\` if you're using the cookie directly.`);
}
function US(e6) {
  return Object.keys(e6).reduce((t, r) => {
    let n = e6[r];
    return n && (t[r] = n.module), t;
  }, {});
}
var w0 = ((e6) => (e6.Development = "development", e6.Production = "production", e6.Test = "test", e6))(w0 || {});
function HS(e6) {
  return e6 === "development" || e6 === "production" || e6 === "test";
}
function x0(e6, t) {
  if (e6 instanceof Error && t !== "development") {
    let r = new Error("Unexpected Server Error");
    return r.stack = void 0, r;
  }
  return e6;
}
function Tc(e6, t) {
  return Object.entries(e6).reduce((r, [n, i]) => Object.assign(r, { [n]: x0(i, t) }), {});
}
function jx(e6, t) {
  let r = x0(e6, t);
  return { message: r.message, stack: r.stack };
}
function jl(e6, t) {
  if (e6 === false || e6 === null || typeof e6 > "u") throw console.error("The following error is a bug in React Router; please open an issue! https://github.com/remix-run/react-router/issues/new/choose"), new Error(t);
}
function Ux(e6, t, r, n, i) {
  let a = St(t, n, i ?? "/", false, r);
  return a ? a.map((o) => {
    let l = e6[o.route.id];
    return jl(l, `Route with id "${o.route.id}" not found in manifest.`), { params: o.params, pathname: o.pathname, route: l };
  }) : null;
}
async function Dx(e6, t, r) {
  let n = await e6({ request: r.v8_passThroughRequests ? t.request : VS(BS(t.request)), url: t.url, params: t.params, context: t.context, pattern: t.pattern });
  if (yn(n) && n.init && n.init.status && Nl(n.init.status)) throw new Response(null, n.init);
  return n;
}
function BS(e6) {
  let t = new URL(e6.url), r = t.searchParams.getAll("index");
  t.searchParams.delete("index");
  let n = [];
  for (let a of r) a && n.push(a);
  for (let a of n) t.searchParams.append("index", a);
  let i = { method: e6.method, body: e6.body, headers: e6.headers, signal: e6.signal };
  return i.body && (i.duplex = "half"), new Request(t.href, i);
}
function VS(e6) {
  let t = new URL(e6.url);
  t.searchParams.delete("_routes");
  let r = { method: e6.method, body: e6.body, headers: e6.headers, signal: e6.signal };
  return r.body && (r.duplex = "half"), new Request(t.href, r);
}
var Hx = "__reactRouterDevServerHooks";
function Bx(e6) {
  globalThis[Hx] = e6;
}
function h0() {
  return globalThis[Hx];
}
function Vx(e6, t) {
  if (typeof process < "u") try {
    if (process.env.hasOwnProperty("IS_RR_BUILD_REQUEST") && process.env.IS_RR_BUILD_REQUEST === "yes") return e6.headers.get(t);
  } catch {
  }
  return null;
}
function WS(e6) {
  let t = {};
  return Object.values(e6).forEach((r) => {
    if (r) {
      let n = r.parentId || "";
      t[n] || (t[n] = []), t[n].push(r);
    }
  }), t;
}
function Wx(e6, t, r = "", n = WS(e6)) {
  return (n[r] || []).map((i) => {
    let a = { hasErrorBoundary: i.id === "root" || i.module.ErrorBoundary != null, id: i.id, path: i.path, middleware: i.module.middleware, loader: i.module.loader ? async (o) => {
      let l = Vx(o.request, "X-React-Router-Prerender-Data");
      if (l != null) {
        let u = l && decodeURI(l);
        jl(u, "Missing prerendered data for route");
        let c = new TextEncoder().encode(u), d = new ReadableStream({ start(v) {
          v.enqueue(c), v.close();
        } }), p = (await qi(d, global)).value;
        if (p && Ar in p) {
          let v = p[Ar], y = { status: v.status };
          throw v.reload ? lc(v.redirect, y) : v.replace ? sc(v.redirect, y) : Hi(v.redirect, y);
        } else {
          jl(p && i.id in p, "Unable to decode prerendered data");
          let v = p[i.id];
          return jl("data" in v, "Unable to process prerendered data"), v.data;
        }
      }
      return await Dx(i.module.loader, o, t);
    } : void 0, action: i.module.action ? (o) => Dx(i.module.action, o, t) : void 0, handle: i.module.handle };
    return i.index ? { index: true, ...a } : { caseSensitive: i.caseSensitive, children: Wx(e6, t, i.id, n), ...a };
  });
}
function Nx(e6) {
  return bn(JSON.stringify(e6));
}
function b0(e6, t) {
  return YS(e6, (r) => {
    let n = t.routes[r.route.id];
    return jl(n, `Route with id "${r.route.id}" not found in build`), n.module.headers;
  });
}
function YS(e6, t, r) {
  let n = e6.errors ? e6.matches.findIndex((l) => e6.errors[l.route.id]) : -1, i = n >= 0 ? e6.matches.slice(0, n + 1) : e6.matches, a;
  if (n >= 0) {
    let { actionHeaders: l, actionData: s, loaderHeaders: u, loaderData: c } = e6;
    e6.matches.slice(n).some((d) => {
      let f = d.route.id;
      return l[f] && (!s || !s.hasOwnProperty(f)) ? a = l[f] : u[f] && !c.hasOwnProperty(f) && (a = u[f]), a != null;
    });
  }
  let o = new Headers(r);
  return i.reduce((l, s, u) => {
    let { id: c } = s.route, d = e6.loaderHeaders[c] || new Headers(), f = e6.actionHeaders[c] || new Headers(), p = a != null && u === i.length - 1, v = p && a !== d && a !== f, y = t(s);
    if (y == null) {
      let m = new Headers(l);
      return v && Ki(a, m), Ki(f, m), Ki(d, m), m;
    }
    let g = new Headers(typeof y == "function" ? y({ loaderHeaders: d, parentHeaders: l, actionHeaders: f, errorHeaders: p ? a : void 0 }) : y);
    return v && Ki(a, g), Ki(f, g), Ki(d, g), Ki(l, g), g;
  }, new Headers(o));
}
function Ki(e6, t) {
  let r = e6.get("Set-Cookie");
  if (r) {
    let n = (0, Yx.splitCookiesString)(r), i = new Set(t.getSetCookie());
    n.forEach((a) => {
      i.has(a) || t.append("Set-Cookie", a);
    });
  }
}
function qx(e6, t) {
  let r = e6.headers.get("origin"), n = null, i = null;
  try {
    typeof r == "string" && r !== "null" ? (i = new URL(r), n = i.host) : n = r;
  } catch {
    throw new Error("`origin` header is not a valid URL. Aborting the action.");
  }
  let a = new URL(e6.url), o = i ? i.origin === a.origin : n === a.host;
  if (n && !o && !GS(n, t)) throw new Error("The `request.url` origin does not match `origin` header from a forwarded action request. Aborting the action.");
}
function qS(e6, t) {
  let r = e6.split("."), n = t.split(".");
  if (n.length < 1 || r.length < n.length) return false;
  for (; n.length; ) {
    let i = n.pop(), a = r.pop();
    switch (i) {
      case "":
        return false;
      case "*": {
        if (a) continue;
        return false;
      }
      case "**":
        return n.length > 0 ? false : a !== void 0;
      case void 0:
      default:
        if (a !== i) return false;
    }
  }
  return r.length === 0;
}
function GS(e6, t = []) {
  return t.some((r) => r && (r === e6 || qS(e6, r)));
}
function Hl(e6, t, r) {
  t = t || "/";
  let n = new URL(e6.url), i = n.pathname;
  r?.v8_trailingSlashAwareDataRequests ? i.endsWith("/_.data") ? i = i.replace(/_\.data$/, "") : i = i.replace(/\.data$/, "") : (Ze(i, t) === "/_root.data" ? i = t : i.endsWith(".data") && (i = i.replace(/\.data$/, "")), Ze(i, t) !== "/" && i.endsWith("/") && (i = i.slice(0, -1)));
  let a = new URLSearchParams(n.search);
  a.delete("_routes");
  let o = a.toString();
  return o && (o = `?${o}`), { pathname: i, search: o, hash: "" };
}
var Gx = /* @__PURE__ */ new Set([...Vp, 304]);
async function KS(e6, t, r, n, i, a, o) {
  try {
    try {
      qx(n, Array.isArray(e6.allowedActionOrigins) ? e6.allowedActionOrigins : []);
    } catch {
      return s(new Error("Bad Request"), 400);
    }
    let c = e6.future.v8_passThroughRequests ? n : new Request(i, { method: n.method, body: n.body, headers: n.headers, signal: n.signal, ...n.body ? { duplex: "half" } : void 0 }), d = await r.query(c, { requestContext: a, skipLoaderErrorBubbling: true, skipRevalidation: true, generateMiddlewareResponse: e6.future.v8_middleware ? async (f) => {
      try {
        let p = await f(c);
        return l(p);
      } catch (p) {
        return s(p);
      }
    } : void 0, normalizePath: (f) => Hl(f, e6.basename, e6.future) });
    return l(d);
  } catch (c) {
    return s(c);
  }
  function l(c) {
    return $e(c) ? c : u(c);
  }
  function s(c, d = 500) {
    return o(c), Ul(n, e6, t, { result: { error: c }, headers: new Headers(), status: d });
  }
  function u(c) {
    let d = b0(c, e6);
    if (Nl(c.statusCode) && d.has("Location")) return new Response(null, { status: c.statusCode, headers: d });
    c.errors && (Object.values(c.errors).forEach((p) => {
      (!Be(p) || p.error) && o(p);
    }), c.errors = Tc(c.errors, t));
    let f;
    return c.errors ? f = { error: Object.values(c.errors)[0] } : f = { data: Object.values(c.actionData || {})[0] }, Ul(n, e6, t, { result: f, headers: d, status: c.statusCode });
  }
}
async function XS(e6, t, r, n, i, a, o) {
  let l = new URL(n.url).searchParams.get("_routes"), s = l ? new Set(l.split(",")) : null;
  try {
    let f = e6.future.v8_passThroughRequests ? n : new Request(i, { headers: n.headers, signal: n.signal }), p = await r.query(f, { requestContext: a, filterMatchesToLoad: (v) => !s || s.has(v.route.id), skipLoaderErrorBubbling: true, generateMiddlewareResponse: e6.future.v8_middleware ? async (v) => {
      try {
        let y = await v(f);
        return u(y);
      } catch (y) {
        return c(y);
      }
    } : void 0, normalizePath: (v) => Hl(v, e6.basename, e6.future) });
    return u(p);
  } catch (f) {
    return c(f);
  }
  function u(f) {
    return $e(f) ? f : d(f);
  }
  function c(f) {
    return o(f), Ul(n, e6, t, { result: { error: f }, headers: new Headers(), status: 500 });
  }
  function d(f) {
    let p = b0(f, e6);
    if (Nl(f.statusCode) && p.has("Location")) return new Response(null, { status: f.statusCode, headers: p });
    f.errors && (Object.values(f.errors).forEach((g) => {
      (!Be(g) || g.error) && o(g);
    }), f.errors = Tc(f.errors, t));
    let v = {}, y = new Set(f.matches.filter((g) => s ? s.has(g.route.id) : g.route.loader != null).map((g) => g.route.id));
    if (f.errors) for (let [g, m] of Object.entries(f.errors)) v[g] = { error: m };
    for (let [g, m] of Object.entries(f.loaderData)) !(g in v) && y.has(g) && (v[g] = { data: m });
    return Ul(n, e6, t, { result: v, headers: p, status: f.statusCode });
  }
}
function Ul(e6, t, r, { result: n, headers: i, status: a }) {
  let o = new Headers(i);
  return o.set("X-Remix-Response", "yes"), Gx.has(a) ? new Response(null, { status: a, headers: o }) : (o.set("Content-Type", "text/x-script"), o.delete("Content-Length"), new Response(g0(n, e6.signal, t.entry.module.streamTimeout, r), { status: a || 200, headers: o }));
}
function Lx(e6, t, r, n) {
  let i = QS(e6.status, e6.headers, r.basename), a = new Headers(e6.headers);
  return a.delete("Location"), a.set("Content-Type", "text/x-script"), Ul(t, r, n, { result: t.method === "GET" ? { [Ar]: i } : i, headers: a, status: wc });
}
function QS(e6, t, r) {
  let n = t.get("Location");
  return r && (n = Ze(n, r) || n), { redirect: n, status: e6, revalidate: t.has("X-Remix-Revalidate") || t.has("Set-Cookie"), reload: t.has("X-Remix-Reload-Document"), replace: t.has("X-Remix-Replace") };
}
function g0(e6, t, r, n) {
  let i = new AbortController(), a = setTimeout(() => {
    i.abort(new Error("Server Timeout")), l();
  }, typeof r == "number" ? r : 4950), o = () => {
    i.abort(t.reason), l();
  };
  t.addEventListener("abort", o);
  let l = () => {
    clearTimeout(a), t.removeEventListener("abort", o);
  };
  return z2(e6, { signal: i.signal, onComplete: l, plugins: [(s) => {
    if (s instanceof Error) {
      let { name: u, message: c, stack: d } = n === "production" ? x0(s, n) : s;
      return ["SanitizedError", u, c, d];
    }
    if (s instanceof lt) {
      let { data: u, status: c, statusText: d } = s;
      return ["ErrorResponse", u, c, d];
    }
    if (s && typeof s == "object" && Ar in s) return ["SingleFetchRedirect", s[Ar]];
  }], postPlugins: [(s) => {
    if (s && typeof s == "object") return ["SingleFetchClassInstance", Object.fromEntries(Object.entries(s))];
  }, () => ["SingleFetchFallback"]] });
}
function Mx(e6, t) {
  let r = Wx(e6.routes, e6.future), n = HS(t) ? t : "production", i = Rp(r, { basename: e6.basename, instrumentations: e6.entry.module.instrumentations, future: e6.future }), a = e6.entry.module.handleError || ((l, { request: s }) => {
    n !== "test" && !s.signal.aborted && console.error(Be(l) && l.error ? l.error : l);
  }), o = async (l, s) => {
    let u = {}, c, d = (h) => {
      t === "development" && h0()?.processRequestError?.(h), a(h, { context: c, params: u, request: l });
    };
    if (e6.future.v8_middleware) {
      if (s && !(s instanceof yr)) {
        let h = new Error("Invalid `context` value provided to `handleRequest`. When middleware is enabled you must return an instance of `RouterContextProvider` from your `getLoadContext` function.");
        return d(h), Fc(h, n);
      }
      c = s || new yr();
    } else c = s || {};
    let f = new URL(l.url), p = Hl(l, e6.basename, e6.future).pathname, v = Vx(l, "X-React-Router-SPA-Mode") === "yes";
    if (!e6.ssr) {
      let h = decodeURI(p);
      if (e6.basename && e6.basename !== "/") {
        let w = Ze(h, e6.basename);
        if (w == null) return a(new lt(404, "Not Found", `Refusing to prerender the \`${h}\` path because it does not start with the basename \`${e6.basename}\``), { context: c, params: u, request: l }), new Response("Not Found", { status: 404, statusText: "Not Found" });
        h = w;
      }
      if (e6.prerender.length === 0) v = true;
      else if (!e6.prerender.includes(h.replace(/\/$/, "")) && !e6.prerender.includes(h.replace(/[^/]$/, "/"))) {
        if (f.pathname.endsWith(".data")) return a(new lt(404, "Not Found", `Refusing to SSR the path \`${h}\` because \`ssr:false\` is set and the path is not included in the \`prerender\` config, so in production the path will be a 404.`), { context: c, params: u, request: l }), new Response("Not Found", { status: 404, statusText: "Not Found" });
        v = true;
      }
    }
    let y = Qp(e6.routeDiscovery.manifestPath, e6.basename);
    if (e6.routeDiscovery.mode === "lazy" && f.pathname === y) try {
      return await ZS(e6, i.dataRoutes, i._internalRouteBranches, f);
    } catch (h) {
      return d(h), new Response("Unknown Server Error", { status: 500 });
    }
    let g = Ux(e6.routes, i.dataRoutes, i._internalRouteBranches, p, e6.basename);
    g && g.length > 0 && Object.assign(u, g[0].params);
    let m;
    if (f.pathname.endsWith(".data")) m = await JS(n, e6, i, l, p, c, d), Ga(m) && (m = Lx(m, l, e6, n)), e6.entry.module.handleDataRequest && (m = await e6.entry.module.handleDataRequest(m, { context: c, params: g ? g[0].params : {}, request: l }), Ga(m) && (m = Lx(m, l, e6, n)));
    else if (!v && g && g[g.length - 1].route.module.default == null && g[g.length - 1].route.module.ErrorBoundary == null) m = await tC(n, e6, i, g.slice(-1)[0].route.id, l, c, d);
    else {
      let { pathname: h } = f, w;
      e6.unstable_getCriticalCss ? w = await e6.unstable_getCriticalCss({ pathname: h }) : t === "development" && h0()?.getCriticalCss && (w = await h0()?.getCriticalCss?.(h)), m = await eC(n, e6, i, l, c, d, v, w);
    }
    return l.method === "HEAD" ? new Response(null, { headers: m.headers, status: m.status, statusText: m.statusText }) : m;
  };
  return e6.entry.module.instrumentations && (o = Pw(o, e6.entry.module.instrumentations.map((l) => l.handler).filter(Boolean))), { serverMode: n, staticHandler: i, errorHandler: a, requestHandler: o };
}
var Kx = (e6, t) => {
  let r, n, i, a, o;
  return async function(s, u) {
    if (r = typeof e6 == "function" ? await e6() : e6, typeof e6 == "function") {
      let c = Mx(r, t);
      n = c.serverMode, i = c.staticHandler, a = c.errorHandler, o = c.requestHandler;
    } else if (!n || !i || !a || !o) {
      let c = Mx(r, t);
      n = c.serverMode, i = c.staticHandler, a = c.errorHandler, o = c.requestHandler;
    }
    return o(s, u);
  };
};
async function ZS(e6, t, r, n) {
  if (n.toString().length > Ec) return new Response(null, { statusText: "Bad Request", status: 400 });
  if (e6.assets.version !== n.searchParams.get("version")) return new Response(null, { status: 204, headers: { "X-Remix-Reload-Document": "true" } });
  let i = {};
  if (n.searchParams.has("paths")) {
    let a = n.searchParams.get("paths") || "", o = new Set(a.split(",").filter(Boolean));
    for (let l of o) {
      l.startsWith("/") || (l = `/${l}`);
      let s = Ux(e6.routes, t, r, l, e6.basename);
      if (s) for (let u of s) {
        let c = u.route.id, d = e6.assets.routes[c];
        d && (i[c] = d);
      }
    }
    return Response.json(i, { headers: { "Cache-Control": "public, max-age=31536000, immutable" } });
  }
  return new Response("Invalid Request", { status: 400 });
}
async function JS(e6, t, r, n, i, a, o) {
  let l = new URL(n.url);
  return l.pathname = i, Ge(n.method) ? await KS(t, e6, r, n, l, a, o) : await XS(t, e6, r, n, l, a, o);
}
async function eC(e6, t, r, n, i, a, o, l) {
  try {
    if (Ge(n.method)) try {
      qx(n, Array.isArray(t.allowedActionOrigins) ? t.allowedActionOrigins : []);
    } catch (c) {
      return a(c), new Response("Bad Request", { status: 400 });
    }
    let u = await r.query(n, { requestContext: i, generateMiddlewareResponse: t.future.v8_middleware ? async (c) => {
      try {
        let d = await c(n);
        return $e(d) || (d = await s(d, o)), d;
      } catch (d) {
        return a(d), new Response(null, { status: 500 });
      }
    } : void 0, normalizePath: (c) => Hl(c, t.basename, t.future) });
    return $e(u) || (u = await s(u, o)), u;
  } catch (u) {
    return a(u), new Response(null, { status: 500 });
  }
  async function s(u, c) {
    let d = b0(u, t);
    if (Gx.has(u.statusCode)) return new Response(null, { status: u.statusCode, headers: d });
    u.errors && (Object.values(u.errors).forEach((g) => {
      (!Be(g) || g.error) && a(g);
    }), u.errors = Tc(u.errors, e6));
    let f = { loaderData: u.loaderData, actionData: u.actionData, errors: u.errors }, p = { basename: t.basename, future: t.future, routeDiscovery: t.routeDiscovery, ssr: t.ssr, isSpaMode: c }, v = { manifest: t.assets, branches: r._internalRouteBranches, routeModules: US(t.routes), staticHandlerContext: u, criticalCss: l, serverHandoffString: Nx({ ...p, criticalCss: l }), serverHandoffStream: g0(f, n.signal, t.entry.module.streamTimeout, e6), renderMeta: {}, future: t.future, ssr: t.ssr, routeDiscovery: t.routeDiscovery, isSpaMode: c, serializeError: (g) => jx(g, e6) }, y = t.entry.module.default;
    try {
      return await y(n, u.statusCode, d, v, i);
    } catch (g) {
      a(g);
      let m = g;
      if ($e(g)) try {
        let w = await nC(g);
        m = new lt(g.status, g.statusText, w);
      } catch {
      }
      u = Sp(r.dataRoutes, u, m), u.errors && (u.errors = Tc(u.errors, e6));
      let h = { loaderData: u.loaderData, actionData: u.actionData, errors: u.errors };
      v = { ...v, staticHandlerContext: u, serverHandoffString: Nx(p), serverHandoffStream: g0(h, n.signal, t.entry.module.streamTimeout, e6), renderMeta: {} };
      try {
        return await y(n, u.statusCode, d, v, i);
      } catch (w) {
        return a(w), Fc(w, e6);
      }
    }
  }
}
async function tC(e6, t, r, n, i, a, o) {
  try {
    let u = await r.queryRoute(i, { routeId: n, requestContext: a, generateMiddlewareResponse: t.future.v8_middleware ? async (c) => {
      try {
        let d = await c(i);
        return l(d);
      } catch (d) {
        return s(d);
      }
    } : void 0, normalizePath: (c) => Hl(c, t.basename, t.future) });
    return l(u);
  } catch (u) {
    return s(u);
  }
  function l(u) {
    return $e(u) ? u : typeof u == "string" ? new Response(u) : Response.json(u);
  }
  function s(u) {
    if ($e(u)) return u;
    if (Be(u)) return o(u), rC(u, e6);
    if (u instanceof Error && u.message === "Expected a response from queryRoute") {
      let c = new Error("Expected a Response to be returned from resource route handler");
      return o(c), Fc(c, e6);
    }
    return o(u), Fc(u, e6);
  }
}
function rC(e6, t) {
  return Response.json(jx(e6.error || new Error("Unexpected Server Error"), t), { status: e6.status, statusText: e6.statusText });
}
function Fc(e6, t) {
  let r = "Unexpected Server Error";
  return t !== "production" && (r += `

${String(e6)}`), new Response(r, { status: 500, headers: { "Content-Type": "text/plain" } });
}
function nC(e6) {
  let t = e6.headers.get("Content-Type");
  return t && /\bapplication\/json\b/.test(t) ? e6.body == null ? null : e6.json() : e6.text();
}
function p0(e6) {
  return `__flash_${e6}__`;
}
var Ic = (e6 = {}, t = "") => {
  let r = new Map(Object.entries(e6));
  return { get id() {
    return t;
  }, get data() {
    return Object.fromEntries(r);
  }, has(n) {
    return r.has(n) || r.has(p0(n));
  }, get(n) {
    if (r.has(n)) return r.get(n);
    let i = p0(n);
    if (r.has(i)) {
      let a = r.get(i);
      return r.delete(i), a;
    }
  }, set(n, i) {
    r.set(n, i);
  }, flash(n, i) {
    r.set(p0(n), i);
  }, unset(n) {
    r.delete(n);
  } };
};
var Xx = (e6) => e6 != null && typeof e6.id == "string" && typeof e6.data < "u" && typeof e6.has == "function" && typeof e6.get == "function" && typeof e6.set == "function" && typeof e6.flash == "function" && typeof e6.unset == "function";
function k0({ cookie: e6, createData: t, readData: r, updateData: n, deleteData: i }) {
  let a = Oc(e6) ? e6 : zc(e6?.name || "__session", e6);
  return Qx(a), { async getSession(o, l) {
    let s = o && await a.parse(o, l), u = s && await r(s);
    return Ic(u || {}, s || "");
  }, async commitSession(o, l) {
    let { id: s, data: u } = o, c = l?.maxAge != null ? new Date(Date.now() + l.maxAge * 1e3) : l?.expires != null ? l.expires : a.expires;
    return s ? await n(s, u, c) : s = await t(u, c), a.serialize(s, l);
  }, async destroySession(o, l) {
    return await i(o.id), a.serialize("", { ...l, maxAge: void 0, expires: /* @__PURE__ */ new Date(0) });
  } };
}
function Qx(e6) {
  Xa(e6.isSigned, `The "${e6.name}" cookie is not signed, but session cookies should be signed to prevent tampering on the client before they are sent back to the server. See https://reactrouter.com/explanation/sessions-and-cookies#signing-cookies for more information.`);
}
function Zx({ cookie: e6 } = {}) {
  let t = Oc(e6) ? e6 : zc(e6?.name || "__session", e6);
  return Qx(t), { async getSession(r, n) {
    return Ic(r && await t.parse(r, n) || {});
  }, async commitSession(r, n) {
    let i = await t.serialize(r.data, n);
    if (i.length > 4096) throw new Error("Cookie length will exceed browser maximum. Length: " + i.length);
    return i;
  }, async destroySession(r, n) {
    return t.serialize("", { ...n, maxAge: void 0, expires: /* @__PURE__ */ new Date(0) });
  } };
}
function Jx({ cookie: e6 } = {}) {
  let t = /* @__PURE__ */ new Map();
  return k0({ cookie: e6, async createData(r, n) {
    let i = Math.random().toString(36).substring(2, 10);
    return t.set(i, { data: r, expires: n }), i;
  }, async readData(r) {
    if (t.has(r)) {
      let { data: n, expires: i } = t.get(r);
      if (!i || i > /* @__PURE__ */ new Date()) return n;
      i && t.delete(r);
    }
    return null;
  }, async updateData(r, n, i) {
    t.set(r, { data: n, expires: i });
  }, async deleteData(r) {
    t.delete(r);
  } });
}
function e4(e6, ...t) {
  let r = t[0], n = iC(e6).replace(/\/:([\w-]+)(\?)?/g, (i, a, o) => {
    let l = o === void 0, s = r?.[a];
    if (l && s === void 0) throw new Error(`Path '${e6}' requires param '${a}' but it was not provided`);
    return s === void 0 ? "" : "/" + s;
  });
  if (e6.endsWith("*")) {
    let i = r?.["*"];
    i !== void 0 && (n += "/" + i);
  }
  return n || "/";
}
function iC(e6) {
  let t = e6.length - 1, r = e6[t];
  if (r !== "*" && r !== "/") return e6;
  for (t--; t >= 0 && e6[t] === "/"; t--) ;
  return e6.slice(0, t + 1);
}
var v0 = new TextEncoder();
var Px = "</body></html>";
function _x(e6) {
  let t = new TextDecoder(), r, n = new Promise((s) => r = s), i = false, a = [], o = null;
  function l(s) {
    for (let u of a) {
      let c = t.decode(u, { stream: true });
      c.endsWith(Px) && (c = c.slice(0, -Px.length)), s.enqueue(v0.encode(c));
    }
    a.length = 0, o = null;
  }
  return new TransformStream({ transform(s, u) {
    a.push(s), !o && (o = setTimeout(async () => {
      l(u), i || (i = true, aC(e6, u).catch((c) => u.error(c)).then(r));
    }, 0));
  }, async flush(s) {
    await n, o && (clearTimeout(o), l(s)), s.enqueue(v0.encode("</body></html>"));
  } });
}
async function aC(e6, t) {
  let r = new TextDecoder("utf-8", { fatal: true }), n = e6.getReader();
  try {
    let a;
    for (; (a = await n.read()) && !a.done; ) {
      let o = a.value;
      try {
        m0(JSON.stringify(r.decode(o, { stream: true })), t);
      } catch {
        let s = JSON.stringify(btoa(String.fromCodePoint(...o)));
        m0(`Uint8Array.from(atob(${s}), m => m.codePointAt(0))`, t);
      }
    }
  } finally {
    n.releaseLock();
  }
  let i = r.decode();
  i.length && m0(JSON.stringify(i), t);
}
function m0(e6, t) {
  t.enqueue(v0.encode(`<script>${oC(`(self.__FLIGHT_DATA||=[]).push(${e6})`)}<\/script>`));
}
function oC(e6) {
  return e6.replace(/<!--/g, "<\\!--").replace(/<\/(script)/gi, "</\\$1");
}
var t4 = class extends gt.default.Component {
  constructor(e6) {
    super(e6), this.state = { error: null, location: e6.location };
  }
  static getDerivedStateFromError(e6) {
    return { error: e6 };
  }
  static getDerivedStateFromProps(e6, t) {
    return t.location !== e6.location ? { error: null, location: e6.location } : { error: t.error, location: t.location };
  }
  render() {
    return this.state.error ? gt.default.createElement(r4, { error: this.state.error, renderAppShell: true }) : this.props.children;
  }
};
function Ax({ renderAppShell: e6, title: t, children: r }) {
  return e6 ? gt.default.createElement("html", { lang: "en" }, gt.default.createElement("head", null, gt.default.createElement("meta", { charSet: "utf-8" }), gt.default.createElement("meta", { name: "viewport", content: "width=device-width,initial-scale=1,viewport-fit=cover" }), gt.default.createElement("title", null, t)), gt.default.createElement("body", null, gt.default.createElement("main", { style: { fontFamily: "system-ui, sans-serif", padding: "2rem" } }, r))) : r;
}
function r4({ error: e6, renderAppShell: t }) {
  console.error(e6);
  let r = gt.default.createElement("script", { dangerouslySetInnerHTML: { __html: `
        console.log(
          "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."
        );
      ` } });
  if (Be(e6)) return gt.default.createElement(Ax, { renderAppShell: t, title: "Unhandled Thrown Response!" }, gt.default.createElement("h1", { style: { fontSize: "24px" } }, e6.status, " ", e6.statusText), Gr ? r : null);
  let n;
  if (e6 instanceof Error) n = e6;
  else {
    let i = e6 == null ? "Unknown Error" : typeof e6 == "object" && "toString" in e6 ? e6.toString() : JSON.stringify(e6);
    n = new Error(i);
  }
  return gt.default.createElement(Ax, { renderAppShell: t, title: "Application Error!" }, gt.default.createElement("h1", { style: { fontSize: "24px" } }, "Application Error"), gt.default.createElement("pre", { style: { padding: "2rem", background: "hsla(10, 50%, 50%, 0.1)", color: "red", overflow: "auto" } }, n.stack), r);
}
function n4({ hasRootLayout: e6 }) {
  let t = Wi();
  if (e6 === void 0) throw new Error("Missing 'hasRootLayout' prop");
  return gt.default.createElement(r4, { renderAppShell: !e6, error: t });
}
function lC(e6) {
  let t = {};
  for (let r of e6.matches) i4(t, r);
  return t;
}
function i4(e6, t) {
  t = Array.isArray(t) ? t : [t];
  for (let r of t) e6[r.id] = { links: r.links, meta: r.meta, default: sC };
}
var sC = () => null;
var Tx = "/__manifest";
var uC = "use";
var Fx = ao[uC];
function cC(e6) {
  if (Fx) return Fx(e6);
  throw new Error("React Router v7 requires React 19+ for RSC features.");
}
async function a4({ request: e6, serverResponse: t, createFromReadableStream: r, renderHTML: n, hydrate: i = true }) {
  let a = new URL(e6.url);
  if (dC(a) || fC(a) || e6.headers.has("rsc-action-id") || t.headers.get("React-Router-Resource") === "true") return t;
  if (!t.body) throw new Error("Missing body in server response");
  let s = t.clone(), u = null;
  i && (u = t.clone());
  let c = t.body, d, f = [], p = () => d ? new ReadableStream({ start(h) {
    d.forEach((w) => h.enqueue(w)), f.push(h);
  } }) : (d = [], c.pipeThrough(new TransformStream({ transform(h, w) {
    d.push(h), w.enqueue(h), f.forEach((b) => b.enqueue(h));
  }, flush() {
    f.forEach((h) => h.close()), f = [];
  } }))), v = null, y = () => {
    let h = Promise.resolve(r(p()));
    return Object.defineProperties(h, { _deepestRenderedBoundaryId: { get() {
      return v;
    }, set(w) {
      v = w;
    } }, formState: { get() {
      return h.then((w) => w.type === "render" ? w.formState : void 0);
    } } });
  }, g, m;
  try {
    if (!s.body) throw new Error("Failed to clone server response");
    let h = await r(s.body);
    if (t.status === wc && h.type === "redirect") {
      if (wr(h.location)) throw new Error("Invalid redirect location");
      let N = new Headers(t.headers);
      return N.delete("Content-Encoding"), N.delete("Content-Length"), N.delete("Content-Type"), N.delete("X-Remix-Response"), N.set("Location", h.location), new Response(u?.body || "", { headers: N, status: h.status, statusText: t.statusText });
    }
    let w = new Headers(), b = t.status, k = t.statusText, L = await n(y, { onError(N) {
      if (typeof N == "object" && N && "digest" in N && typeof N.digest == "string") {
        if (g = uc(N.digest), g) return N.digest;
        let A = cc(N.digest);
        if (A) return m = A, b = A.status, k = A.statusText, N.digest;
      }
    }, onHeaders(N) {
      for (let [A, P] of N) w.append(A, P);
    } }), D = new Headers(w);
    for (let [N, A] of t.headers) D.append(N, A);
    if (D.set("Content-Type", "text/html; charset=utf-8"), g) {
      if (wr(g.location)) throw new Error("Invalid redirect location");
      return D.set("Location", g.location), new Response(L, { status: g.status, headers: D });
    }
    let x = new TransformStream({ flush(N) {
      if (g) {
        if (wr(g.location)) return;
        N.enqueue(new TextEncoder().encode(`<meta http-equiv="refresh" content="0;url=${bn(g.location)}"/>`));
      }
    } });
    if (!i) return new Response(L.pipeThrough(x), { status: b, statusText: k, headers: D });
    if (!u?.body) throw new Error("Failed to clone server response");
    let S = L.pipeThrough(_x(u.body)).pipeThrough(x);
    return new Response(S, { status: b, statusText: k, headers: D });
  } catch (h) {
    if (h instanceof Response) return h;
    if (g) {
      if (wr(g.location)) throw new Error("Invalid redirect location");
      return new Response(`Redirect: ${g.location}`, { status: g.status, headers: { Location: g.location } });
    }
    try {
      let w = m ?? h, [b, k] = Be(w) ? [w.status, w.statusText] : [500, ""], L, D = new Headers(), x = await n(() => {
        let _ = Promise.resolve(r(p())).then((I) => Object.assign(I, { status: b, errors: v ? { [v]: w } : {} }));
        return Object.defineProperties(_, { _deepestRenderedBoundaryId: { get() {
          return v;
        }, set(I) {
          v = I;
        } }, formState: { get() {
          return _.then((I) => I.type === "render" ? I.formState : void 0);
        } } });
      }, { onError(P) {
        if (typeof P == "object" && P && "digest" in P && typeof P.digest == "string") {
          if (L = uc(P.digest), L) return P.digest;
          let _ = cc(P.digest);
          if (_) return b = _.status, k = _.statusText, P.digest;
        }
      }, onHeaders(P) {
        for (let [_, I] of P) D.append(_, I);
      } }), S = new Headers(D);
      for (let [P, _] of t.headers) S.append(P, _);
      if (S.set("Content-Type", "text/html; charset=utf-8"), L) {
        if (wr(L.location)) throw new Error("Invalid redirect location");
        return S.set("Location", L.location), new Response(x, { status: L.status, headers: S });
      }
      let N = new TransformStream({ flush(P) {
        if (L) {
          if (wr(L.location)) return;
          P.enqueue(new TextEncoder().encode(`<meta http-equiv="refresh" content="0;url=${bn(L.location)}"/>`));
        }
      } });
      if (!i) return new Response(x.pipeThrough(N), { status: b, statusText: k, headers: S });
      if (!u?.body) throw new Error("Failed to clone server response");
      let A = x.pipeThrough(_x(u.body)).pipeThrough(N);
      return new Response(A, { status: b, statusText: k, headers: S });
    } catch {
    }
    throw h;
  }
}
function o4({ getPayload: e6 }) {
  let t = e6(), r = cC(t);
  if (r.type === "redirect") throw wr(r.location) ? new Error("Invalid redirect location") : new Response(null, { status: r.status, headers: { Location: r.location } });
  if (r.type !== "render") return null;
  let n = { ...r.loaderData };
  for (let l of r.matches) li(l.id, l.clientLoader, l.hasLoader, false) && (l.hydrateFallbackElement || !l.hasLoader) && delete n[l.id];
  let i = { get _deepestRenderedBoundaryId() {
    return t._deepestRenderedBoundaryId ?? null;
  }, set _deepestRenderedBoundaryId(l) {
    t._deepestRenderedBoundaryId = l;
  }, actionData: r.actionData, actionHeaders: {}, basename: r.basename, errors: r.errors, loaderData: n, loaderHeaders: {}, location: r.location, statusCode: 200, matches: r.matches.map((l) => ({ params: l.params, pathname: l.pathname, pathnameBase: l.pathnameBase, route: { id: l.id, action: l.hasAction || !!l.clientAction, handle: l.handle, hasErrorBoundary: l.hasErrorBoundary, loader: l.hasLoader || !!l.clientLoader, index: l.index, path: l.path, shouldRevalidate: l.shouldRevalidate } })) }, a = Ol(r.matches.reduceRight((l, s) => {
    let u = { id: s.id, action: s.hasAction || !!s.clientAction, element: s.element, errorElement: s.errorElement, handle: s.handle, hasErrorBoundary: !!s.errorElement, hydrateFallbackElement: s.hydrateFallbackElement, index: s.index, loader: s.hasLoader || !!s.clientLoader, path: s.path, shouldRevalidate: s.shouldRevalidate };
    return l.length > 0 && (u.children = l), [u];
  }, []), i), o = { future: { v8_middleware: false, v8_trailingSlashAwareDataRequests: true, v8_passThroughRequests: true }, isSpaMode: false, ssr: true, criticalCss: "", manifest: { routes: {}, version: "1", url: "", entry: { module: "", imports: [] } }, routeDiscovery: r.routeDiscovery.mode === "initial" ? { mode: "initial", manifestPath: Tx } : { mode: "lazy", manifestPath: r.routeDiscovery.manifestPath || Tx }, routeModules: lC(r) };
  return ao.createElement(Ll.Provider, { value: true }, ao.createElement(t4, { location: r.location }, ao.createElement(xr.Provider, { value: o }, ao.createElement(zl, { context: i, router: a, hydrate: false, nonce: r.nonce }))));
}
function dC(e6) {
  return e6.pathname.endsWith(".rsc");
}
function fC(e6) {
  return e6.pathname.endsWith(".manifest");
}
function jc({ state: e6, routes: t, getRouteInfo: r, location: n, basename: i, isSpaMode: a }) {
  let o = { ...e6, loaderData: { ...e6.loaderData } }, l = Ja(t, n, i);
  if (l) for (let s of l) {
    let u = s.route.id, c = r(u);
    li(u, c.clientLoader, c.hasLoader, a) && (c.hasHydrateFallback || !c.hasLoader) ? delete o.loaderData[u] : c.hasLoader || (o.loaderData[u] = null);
  }
  return o;
}
var l4 = j(te(), 1);
var s4 = j(pl(), 1);
var st = j(te(), 1);
var lo = j(te(), 1);
var mC = j(pl(), 1);
function E0(e6) {
  return l4.createElement(Tl, { flushSync: s4.flushSync, ...e6 });
}
var X = null;
var Bl = null;
function hC() {
  if (!X && window.__reactRouterContext && window.__reactRouterManifest && window.__reactRouterRouteModules) {
    if (window.__reactRouterManifest.sri === true) {
      let e6 = document.querySelector("script[rr-importmap]");
      if (e6?.textContent) try {
        window.__reactRouterManifest.sri = JSON.parse(e6.textContent).integrity;
      } catch (t) {
        console.error("Failed to parse import map", t);
      }
    }
    X = { context: window.__reactRouterContext, manifest: window.__reactRouterManifest, routeModules: window.__reactRouterRouteModules, stateDecodingPromise: void 0, router: void 0, routerInitialized: false };
  }
}
function pC({ getContext: e6, instrumentations: t }) {
  if (hC(), !X) throw new Error("You must be using the SSR features of React Router in order to skip passing a `router` prop to `<RouterProvider>`");
  let r = X;
  if (!X.stateDecodingPromise) {
    let o = X.context.stream;
    G(o, "No stream found for single fetch decoding"), X.context.stream = void 0, X.stateDecodingPromise = qi(o, window).then((l) => {
      X.context.state = l.value, r.stateDecodingPromise.value = true;
    }).catch((l) => {
      r.stateDecodingPromise.error = l;
    });
  }
  if (X.stateDecodingPromise.error) throw X.stateDecodingPromise.error;
  if (!X.stateDecodingPromise.value) throw X.stateDecodingPromise;
  let n = Gi(X.manifest.routes, X.routeModules, X.context.state, X.context.ssr, X.context.isSpaMode), i;
  if (X.context.isSpaMode) {
    let { loaderData: o } = X.context.state;
    X.manifest.routes.root?.hasLoader && o && "root" in o && (i = { loaderData: { root: o.root } });
  } else i = jc({ state: X.context.state, routes: n, getRouteInfo: (o) => ({ clientLoader: X.routeModules[o]?.clientLoader, hasLoader: X.manifest.routes[o]?.hasLoader === true, hasHydrateFallback: X.routeModules[o]?.HydrateFallback != null }), location: window.location, basename: window.__reactRouterContext?.basename, isSpaMode: X.context.isSpaMode });
  window.history.state && window.history.state.masked && window.history.replaceState({ ...window.history.state, masked: void 0 }, "");
  let a = Bi({ routes: n, history: Za(), basename: X.context.basename, getContext: e6, hydrationData: i, hydrationRouteProperties: Yi, instrumentations: t, mapRouteProperties: Rn, future: { v8_passThroughRequests: X.context.future.v8_passThroughRequests }, dataStrategy: xc(() => a, X.manifest, X.routeModules, X.context.ssr, X.context.basename, X.context.future.v8_trailingSlashAwareDataRequests), patchRoutesOnNavigation: Rc(() => a, X.manifest, X.routeModules, X.context.ssr, X.context.routeDiscovery, X.context.isSpaMode, X.context.basename) });
  return X.router = a, a.state.initialized && (X.routerInitialized = true, a.initialize()), a.createRoutesForHMR = kc, window.__reactRouterDataRouter = a, a;
}
function u4(e6) {
  Bl || (Bl = pC({ getContext: e6.getContext, instrumentations: e6.instrumentations }));
  let [t, r] = st.useState(void 0);
  st.useEffect(() => {
  }, []), st.useEffect(() => {
  }, [t]);
  let [n, i] = st.useState(Bl.state.location);
  return st.useLayoutEffect(() => {
    X && X.router && !X.routerInitialized && (X.routerInitialized = true, X.router.initialize());
  }, []), st.useLayoutEffect(() => {
    if (X && X.router) return X.router.subscribe((a) => {
      a.location !== n && i(a.location);
    });
  }, [n]), G(X, "ssrInfo unavailable for HydratedRouter"), Sc(Bl, X.manifest, X.routeModules, X.context.ssr, X.context.routeDiscovery, X.context.isSpaMode), st.createElement(st.Fragment, null, st.createElement(xr.Provider, { value: { manifest: X.manifest, routeModules: X.routeModules, future: X.context.future, criticalCss: t, ssr: X.context.ssr, isSpaMode: X.context.isSpaMode, routeDiscovery: X.context.routeDiscovery } }, st.createElement(no, { location: n }, st.createElement(E0, { router: Bl, useTransitions: e6.useTransitions, onError: e6.onError }))), st.createElement(st.Fragment, null));
}
var uL = ic();
var b3 = {};
Jm(b3, { BarChart: () => H5, Bullets: () => P5, Button: () => L0, ButtonLink: () => y5, Callout: () => $5, Caption: () => T5, ChoiceRow: () => r9, CloseButton: () => gd, Closing: () => I5, CompareColumns: () => d9, CopyButton: () => Z7, DataTable: () => j5, DotChart: () => b9, Drawer: () => W5, DsButton: () => P0, DsIconButton: () => _0, Facts: () => wd, Figure: () => A5, FileButton: () => Mn, FileCard: () => s9, FileGround: () => l9, FileRouter: () => _N, Group: () => R5, Header: () => E5, Heading: () => L5, ImageFrame: () => y3, KeySentence: () => _5, LineChart: () => g9, Link: () => io, List: () => dN, LiveRegion: () => J5, NavLink: () => $l, NumberedList: () => z5, Paragraph: () => M5, PhotoCard: () => V5, PhotoCards: () => B5, PhotoViewer: () => ls, Photos: () => Nm, ProductCard: () => bN, ProductCarousel: () => RN, ProductDetail: () => lN, ProductGrid: () => EN, ProductImage: () => CN, ProductModal: () => sN, ProductTable: () => NN, ProductTile: () => Om, RangeChart: () => w9, RecommendationCard: () => MN, RecommendationGrid: () => LN, Reveal: () => J9, Route: () => Fl, Routes: () => pc, Row: () => D5, Rows: () => C5, Rule: () => F5, Slider: () => i9, Sparklines: () => y9, StackedBar: () => x9, StripArrows: () => x5, Table: () => O5, Text: () => N5, TextField: () => n9, TextLink: () => Dm, Wordmark: () => v3, liveListEdits: () => X5, liveTarget: () => od, productBadge: () => n3, stripTakeoverEvents: () => ts, useFileContext: () => sm, useLiveDetail: () => Z9, useLiveItem: () => q9, useLiveItems: () => K5, useLiveValue: () => Y9, useLocalState: () => M8, useLocation: () => Ke, useNavigate: () => En, useWakeAgent: () => Rb });
var Im = j(te(), 1);
var Je = j(te(), 1);
var xL = j(te(), 1);
var C0 = j(be(), 1);
var S4 = j(te(), 1);
var C4 = j(be(), 1);
var M0 = j(te(), 1);
var ql = j(be(), 1);
function y4(e6) {
  var t, r, n = "";
  if (typeof e6 == "string" || typeof e6 == "number") n += e6;
  else if (typeof e6 == "object") if (Array.isArray(e6)) {
    var i = e6.length;
    for (t = 0; t < i; t++) e6[t] && (r = y4(e6[t])) && (n && (n += " "), n += r);
  } else for (r in e6) e6[r] && (n && (n += " "), n += r);
  return n;
}
function w4() {
  for (var e6, t, r = 0, n = "", i = arguments.length; r < i; r++) (e6 = arguments[r]) && (t = y4(e6)) && (n && (n += " "), n += t);
  return n;
}
var gC = (e6) => {
  let t = yC(e6), { conflictingClassGroups: r, conflictingClassGroupModifiers: n } = e6;
  return { getClassGroupId: (i) => {
    let a = i.split("-");
    return a[0] === "" && a.length !== 1 && a.shift(), x4(a, t) || vC(i);
  }, getConflictingClassGroupIds: (i, a) => {
    let o = r[i] || [];
    return a && n[i] ? [...o, ...n[i]] : o;
  } };
};
var x4 = (e6, t) => {
  if (e6.length === 0) return t.classGroupId;
  let r = e6[0], n = t.nextPart.get(r), i = n ? x4(e6.slice(1), n) : void 0;
  if (i) return i;
  if (t.validators.length === 0) return;
  let a = e6.join("-");
  return t.validators.find(({ validator: o }) => o(a))?.classGroupId;
};
var d4 = /^\[(.+)\]$/;
var vC = (e6) => {
  if (d4.test(e6)) {
    let t = d4.exec(e6)[1], r = t?.substring(0, t.indexOf(":"));
    if (r) return "arbitrary.." + r;
  }
};
var yC = (e6) => {
  let { theme: t, prefix: r } = e6, n = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
  return xC(Object.entries(e6.classGroups), r).forEach(([i, a]) => {
    S0(a, n, i, t);
  }), n;
};
var S0 = (e6, t, r, n) => {
  e6.forEach((i) => {
    if (typeof i == "string") {
      let a = i === "" ? t : f4(t, i);
      a.classGroupId = r;
      return;
    }
    if (typeof i == "function") {
      if (wC(i)) {
        S0(i(n), t, r, n);
        return;
      }
      t.validators.push({ validator: i, classGroupId: r });
      return;
    }
    Object.entries(i).forEach(([a, o]) => {
      S0(o, f4(t, a), r, n);
    });
  });
};
var f4 = (e6, t) => {
  let r = e6;
  return t.split("-").forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r = r.nextPart.get(n);
  }), r;
};
var wC = (e6) => e6.isThemeGetter;
var xC = (e6, t) => t ? e6.map(([r, n]) => {
  let i = n.map((a) => typeof a == "string" ? t + a : typeof a == "object" ? Object.fromEntries(Object.entries(a).map(([o, l]) => [t + o, l])) : a);
  return [r, i];
}) : e6;
var bC = (e6) => {
  if (e6 < 1) return { get: () => {
  }, set: () => {
  } };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), i = (a, o) => {
    r.set(a, o), t++, t > e6 && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return { get(a) {
    let o = r.get(a);
    if (o !== void 0) return o;
    if ((o = n.get(a)) !== void 0) return i(a, o), o;
  }, set(a, o) {
    r.has(a) ? r.set(a, o) : i(a, o);
  } };
};
var kC = (e6) => {
  let { separator: t, experimentalParseClassName: r } = e6, n = t.length === 1, i = t[0], a = t.length, o = (l) => {
    let s = [], u = 0, c = 0, d;
    for (let g = 0; g < l.length; g++) {
      let m = l[g];
      if (u === 0) {
        if (m === i && (n || l.slice(g, g + a) === t)) {
          s.push(l.slice(c, g)), c = g + a;
          continue;
        }
        if (m === "/") {
          d = g;
          continue;
        }
      }
      m === "[" ? u++ : m === "]" && u--;
    }
    let f = s.length === 0 ? l : l.substring(c), p = f.startsWith("!"), v = p ? f.substring(1) : f, y = d && d > c ? d - c : void 0;
    return { modifiers: s, hasImportantModifier: p, baseClassName: v, maybePostfixModifierPosition: y };
  };
  return r ? (l) => r({ className: l, parseClassName: o }) : o;
};
var EC = (e6) => {
  if (e6.length <= 1) return e6;
  let t = [], r = [];
  return e6.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
};
var RC = (e6) => ({ cache: bC(e6.cacheSize), parseClassName: kC(e6), ...gC(e6) });
var SC = /\s+/;
var CC = (e6, t) => {
  let { parseClassName: r, getClassGroupId: n, getConflictingClassGroupIds: i } = t, a = [], o = e6.trim().split(SC), l = "";
  for (let s = o.length - 1; s >= 0; s -= 1) {
    let u = o[s], { modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = r(u), v = !!p, y = n(v ? f.substring(0, p) : f);
    if (!y) {
      if (!v) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (y = n(f), !y) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      v = false;
    }
    let g = EC(c).join(":"), m = d ? g + "!" : g, h = m + y;
    if (a.includes(h)) continue;
    a.push(h);
    let w = i(y, v);
    for (let b = 0; b < w.length; ++b) {
      let k = w[b];
      a.push(m + k);
    }
    l = u + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function DC() {
  let e6 = 0, t, r, n = "";
  for (; e6 < arguments.length; ) (t = arguments[e6++]) && (r = b4(t)) && (n && (n += " "), n += r);
  return n;
}
var b4 = (e6) => {
  if (typeof e6 == "string") return e6;
  let t, r = "";
  for (let n = 0; n < e6.length; n++) e6[n] && (t = b4(e6[n])) && (r && (r += " "), r += t);
  return r;
};
function h4(e6, ...t) {
  let r, n, i, a = o;
  function o(s) {
    let u = t.reduce((c, d) => d(c), e6());
    return r = RC(u), n = r.cache.get, i = r.cache.set, a = l, l(s);
  }
  function l(s) {
    let u = n(s);
    if (u) return u;
    let c = CC(s, r);
    return i(s, c), c;
  }
  return function() {
    return a(DC.apply(null, arguments));
  };
}
var Pe = (e6) => {
  let t = (r) => r[e6] || [];
  return t.isThemeGetter = true, t;
};
var k4 = /^\[(?:([a-z-]+):)?(.+)\]$/i;
var NC = /^\d+\/\d+$/;
var LC = /* @__PURE__ */ new Set(["px", "full", "screen"]);
var MC = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
var PC = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
var _C = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
var AC = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
var TC = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
var Cn = (e6) => so(e6) || LC.has(e6) || NC.test(e6);
var ui = (e6) => uo(e6, "length", HC);
var so = (e6) => !!e6 && !Number.isNaN(Number(e6));
var R0 = (e6) => uo(e6, "number", so);
var Vl = (e6) => !!e6 && Number.isInteger(Number(e6));
var FC = (e6) => e6.endsWith("%") && so(e6.slice(0, -1));
var ue = (e6) => k4.test(e6);
var ci = (e6) => MC.test(e6);
var $C = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
var zC = (e6) => uo(e6, $C, E4);
var OC = (e6) => uo(e6, "position", E4);
var IC = /* @__PURE__ */ new Set(["image", "url"]);
var jC = (e6) => uo(e6, IC, VC);
var UC = (e6) => uo(e6, "", BC);
var Wl = () => true;
var uo = (e6, t, r) => {
  let n = k4.exec(e6);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : false;
};
var HC = (e6) => PC.test(e6) && !_C.test(e6);
var E4 = () => false;
var BC = (e6) => AC.test(e6);
var VC = (e6) => TC.test(e6);
var p4 = () => {
  let e6 = Pe("colors"), t = Pe("spacing"), r = Pe("blur"), n = Pe("brightness"), i = Pe("borderColor"), a = Pe("borderRadius"), o = Pe("borderSpacing"), l = Pe("borderWidth"), s = Pe("contrast"), u = Pe("grayscale"), c = Pe("hueRotate"), d = Pe("invert"), f = Pe("gap"), p = Pe("gradientColorStops"), v = Pe("gradientColorStopPositions"), y = Pe("inset"), g = Pe("margin"), m = Pe("opacity"), h = Pe("padding"), w = Pe("saturate"), b = Pe("scale"), k = Pe("sepia"), L = Pe("skew"), D = Pe("space"), x = Pe("translate"), S = () => ["auto", "contain", "none"], N = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", ue, t], P = () => [ue, t], _ = () => ["", Cn, ui], I = () => ["auto", so, ue], re = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Q = () => ["solid", "dashed", "dotted", "double", "none"], oe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], _e = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], le = () => ["", "0", ue], Ye = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], Ae = () => [so, ue];
  return { cacheSize: 500, separator: ":", theme: { colors: [Wl], spacing: [Cn, ui], blur: ["none", "", ci, ue], brightness: Ae(), borderColor: [e6], borderRadius: ["none", "", "full", ci, ue], borderSpacing: P(), borderWidth: _(), contrast: Ae(), grayscale: le(), hueRotate: Ae(), invert: le(), gap: P(), gradientColorStops: [e6], gradientColorStopPositions: [FC, ui], inset: A(), margin: A(), opacity: Ae(), padding: P(), saturate: Ae(), scale: Ae(), sepia: le(), skew: Ae(), space: P(), translate: P() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", ue] }], container: ["container"], columns: [{ columns: [ci] }], "break-after": [{ "break-after": Ye() }], "break-before": [{ "break-before": Ye() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...re(), ue] }], overflow: [{ overflow: N() }], "overflow-x": [{ "overflow-x": N() }], "overflow-y": [{ "overflow-y": N() }], overscroll: [{ overscroll: S() }], "overscroll-x": [{ "overscroll-x": S() }], "overscroll-y": [{ "overscroll-y": S() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [y] }], "inset-x": [{ "inset-x": [y] }], "inset-y": [{ "inset-y": [y] }], start: [{ start: [y] }], end: [{ end: [y] }], top: [{ top: [y] }], right: [{ right: [y] }], bottom: [{ bottom: [y] }], left: [{ left: [y] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", Vl, ue] }], basis: [{ basis: A() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", ue] }], grow: [{ grow: le() }], shrink: [{ shrink: le() }], order: [{ order: ["first", "last", "none", Vl, ue] }], "grid-cols": [{ "grid-cols": [Wl] }], "col-start-end": [{ col: ["auto", { span: ["full", Vl, ue] }, ue] }], "col-start": [{ "col-start": I() }], "col-end": [{ "col-end": I() }], "grid-rows": [{ "grid-rows": [Wl] }], "row-start-end": [{ row: ["auto", { span: [Vl, ue] }, ue] }], "row-start": [{ "row-start": I() }], "row-end": [{ "row-end": I() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", ue] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", ue] }], gap: [{ gap: [f] }], "gap-x": [{ "gap-x": [f] }], "gap-y": [{ "gap-y": [f] }], "justify-content": [{ justify: ["normal", ..._e()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ..._e(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [..._e(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [h] }], px: [{ px: [h] }], py: [{ py: [h] }], ps: [{ ps: [h] }], pe: [{ pe: [h] }], pt: [{ pt: [h] }], pr: [{ pr: [h] }], pb: [{ pb: [h] }], pl: [{ pl: [h] }], m: [{ m: [g] }], mx: [{ mx: [g] }], my: [{ my: [g] }], ms: [{ ms: [g] }], me: [{ me: [g] }], mt: [{ mt: [g] }], mr: [{ mr: [g] }], mb: [{ mb: [g] }], ml: [{ ml: [g] }], "space-x": [{ "space-x": [D] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [D] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ue, t] }], "min-w": [{ "min-w": [ue, t, "min", "max", "fit"] }], "max-w": [{ "max-w": [ue, t, "none", "full", "min", "max", "fit", "prose", { screen: [ci] }, ci] }], h: [{ h: [ue, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [ue, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [ue, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [ue, t, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", ci, ui] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", R0] }], "font-family": [{ font: [Wl] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", ue] }], "line-clamp": [{ "line-clamp": ["none", so, R0] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Cn, ue] }], "list-image": [{ "list-image": ["none", ue] }], "list-style-type": [{ list: ["none", "disc", "decimal", ue] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e6] }], "placeholder-opacity": [{ "placeholder-opacity": [m] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e6] }], "text-opacity": [{ "text-opacity": [m] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...Q(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", Cn, ui] }], "underline-offset": [{ "underline-offset": ["auto", Cn, ue] }], "text-decoration-color": [{ decoration: [e6] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: P() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ue] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", ue] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [m] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...re(), OC] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", zC] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, jC] }], "bg-color": [{ bg: [e6] }], "gradient-from-pos": [{ from: [v] }], "gradient-via-pos": [{ via: [v] }], "gradient-to-pos": [{ to: [v] }], "gradient-from": [{ from: [p] }], "gradient-via": [{ via: [p] }], "gradient-to": [{ to: [p] }], rounded: [{ rounded: [a] }], "rounded-s": [{ "rounded-s": [a] }], "rounded-e": [{ "rounded-e": [a] }], "rounded-t": [{ "rounded-t": [a] }], "rounded-r": [{ "rounded-r": [a] }], "rounded-b": [{ "rounded-b": [a] }], "rounded-l": [{ "rounded-l": [a] }], "rounded-ss": [{ "rounded-ss": [a] }], "rounded-se": [{ "rounded-se": [a] }], "rounded-ee": [{ "rounded-ee": [a] }], "rounded-es": [{ "rounded-es": [a] }], "rounded-tl": [{ "rounded-tl": [a] }], "rounded-tr": [{ "rounded-tr": [a] }], "rounded-br": [{ "rounded-br": [a] }], "rounded-bl": [{ "rounded-bl": [a] }], "border-w": [{ border: [l] }], "border-w-x": [{ "border-x": [l] }], "border-w-y": [{ "border-y": [l] }], "border-w-s": [{ "border-s": [l] }], "border-w-e": [{ "border-e": [l] }], "border-w-t": [{ "border-t": [l] }], "border-w-r": [{ "border-r": [l] }], "border-w-b": [{ "border-b": [l] }], "border-w-l": [{ "border-l": [l] }], "border-opacity": [{ "border-opacity": [m] }], "border-style": [{ border: [...Q(), "hidden"] }], "divide-x": [{ "divide-x": [l] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [l] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [m] }], "divide-style": [{ divide: Q() }], "border-color": [{ border: [i] }], "border-color-x": [{ "border-x": [i] }], "border-color-y": [{ "border-y": [i] }], "border-color-s": [{ "border-s": [i] }], "border-color-e": [{ "border-e": [i] }], "border-color-t": [{ "border-t": [i] }], "border-color-r": [{ "border-r": [i] }], "border-color-b": [{ "border-b": [i] }], "border-color-l": [{ "border-l": [i] }], "divide-color": [{ divide: [i] }], "outline-style": [{ outline: ["", ...Q()] }], "outline-offset": [{ "outline-offset": [Cn, ue] }], "outline-w": [{ outline: [Cn, ui] }], "outline-color": [{ outline: [e6] }], "ring-w": [{ ring: _() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e6] }], "ring-opacity": [{ "ring-opacity": [m] }], "ring-offset-w": [{ "ring-offset": [Cn, ui] }], "ring-offset-color": [{ "ring-offset": [e6] }], shadow: [{ shadow: ["", "inner", "none", ci, UC] }], "shadow-color": [{ shadow: [Wl] }], opacity: [{ opacity: [m] }], "mix-blend": [{ "mix-blend": [...oe(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": oe() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r] }], brightness: [{ brightness: [n] }], contrast: [{ contrast: [s] }], "drop-shadow": [{ "drop-shadow": ["", "none", ci, ue] }], grayscale: [{ grayscale: [u] }], "hue-rotate": [{ "hue-rotate": [c] }], invert: [{ invert: [d] }], saturate: [{ saturate: [w] }], sepia: [{ sepia: [k] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r] }], "backdrop-brightness": [{ "backdrop-brightness": [n] }], "backdrop-contrast": [{ "backdrop-contrast": [s] }], "backdrop-grayscale": [{ "backdrop-grayscale": [u] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [c] }], "backdrop-invert": [{ "backdrop-invert": [d] }], "backdrop-opacity": [{ "backdrop-opacity": [m] }], "backdrop-saturate": [{ "backdrop-saturate": [w] }], "backdrop-sepia": [{ "backdrop-sepia": [k] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [o] }], "border-spacing-x": [{ "border-spacing-x": [o] }], "border-spacing-y": [{ "border-spacing-y": [o] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", ue] }], duration: [{ duration: Ae() }], ease: [{ ease: ["linear", "in", "out", "in-out", ue] }], delay: [{ delay: Ae() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", ue] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [b] }], "scale-x": [{ "scale-x": [b] }], "scale-y": [{ "scale-y": [b] }], rotate: [{ rotate: [Vl, ue] }], "translate-x": [{ "translate-x": [x] }], "translate-y": [{ "translate-y": [x] }], "skew-x": [{ "skew-x": [L] }], "skew-y": [{ "skew-y": [L] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", ue] }], accent: [{ accent: ["auto", e6] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ue] }], "caret-color": [{ caret: [e6] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": P() }], "scroll-mx": [{ "scroll-mx": P() }], "scroll-my": [{ "scroll-my": P() }], "scroll-ms": [{ "scroll-ms": P() }], "scroll-me": [{ "scroll-me": P() }], "scroll-mt": [{ "scroll-mt": P() }], "scroll-mr": [{ "scroll-mr": P() }], "scroll-mb": [{ "scroll-mb": P() }], "scroll-ml": [{ "scroll-ml": P() }], "scroll-p": [{ "scroll-p": P() }], "scroll-px": [{ "scroll-px": P() }], "scroll-py": [{ "scroll-py": P() }], "scroll-ps": [{ "scroll-ps": P() }], "scroll-pe": [{ "scroll-pe": P() }], "scroll-pt": [{ "scroll-pt": P() }], "scroll-pr": [{ "scroll-pr": P() }], "scroll-pb": [{ "scroll-pb": P() }], "scroll-pl": [{ "scroll-pl": P() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", ue] }], fill: [{ fill: [e6, "none"] }], "stroke-w": [{ stroke: [Cn, ui, R0] }], stroke: [{ stroke: [e6, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
};
var WC = (e6, { cacheSize: t, prefix: r, separator: n, experimentalParseClassName: i, extend: a = {}, override: o = {} }) => {
  Yl(e6, "cacheSize", t), Yl(e6, "prefix", r), Yl(e6, "separator", n), Yl(e6, "experimentalParseClassName", i);
  for (let l in o) YC(e6[l], o[l]);
  for (let l in a) qC(e6[l], a[l]);
  return e6;
};
var Yl = (e6, t, r) => {
  r !== void 0 && (e6[t] = r);
};
var YC = (e6, t) => {
  if (t) for (let r in t) Yl(e6, r, t[r]);
};
var qC = (e6, t) => {
  if (t) for (let r in t) {
    let n = t[r];
    n !== void 0 && (e6[r] = (e6[r] || []).concat(n));
  }
};
var GC = (e6, ...t) => typeof e6 == "function" ? h4(p4, e6, ...t) : h4(() => WC(p4(), e6), ...t);
var KC = { size4xl: "2.1125rem", size3xl: "1.75625rem", size2xl: "1.40625rem", sizeXl: "1.175rem", sizeLg: "1.0625rem", sizeBody: "0.875rem", sizeSm: "0.75rem", sizeXs: "0.6875rem", sizeMono: "0.875rem" };
var XC = { leading4xl: "2.625rem", leading3xl: "2.5rem", leading2xl: "2.25rem", leadingXl: "2rem", leadingLg: "1.75rem", leadingBody: "1.5rem", leadingSm: "1.125rem", leadingXs: "1rem", leadingMono: "1.5rem" };
var QC = GC({ extend: { classGroups: { "font-size": [{ text: Object.keys(KC) }], leading: [{ leading: Object.keys(XC) }] } } });
function D0(...e6) {
  return QC(w4(e6));
}
function m4(e6, t) {
  if (typeof e6 == "function") return e6(t);
  e6 != null && (e6.current = t);
}
function ZC(...e6) {
  return (t) => {
    let r = false, n = e6.map((i) => {
      let a = m4(i, t);
      return !r && typeof a == "function" && (r = true), a;
    });
    if (r) return () => {
      for (let i = 0; i < n.length; i++) {
        let a = n[i];
        typeof a == "function" ? a() : m4(e6[i], null);
      }
    };
  };
}
var JC = /* @__PURE__ */ Symbol.for("react.lazy");
var Uc = Je[" use ".trim().toString()];
function e8(e6) {
  return typeof e6 == "object" && e6 !== null && "then" in e6;
}
function R4(e6) {
  return e6 != null && typeof e6 == "object" && "$$typeof" in e6 && e6.$$typeof === JC && "_payload" in e6 && e8(e6._payload);
}
function t8(e6) {
  let t = r8(e6), r = Je.forwardRef((n, i) => {
    let { children: a, ...o } = n;
    R4(a) && typeof Uc == "function" && (a = Uc(a._payload));
    let l = Je.Children.toArray(a), s = l.find(i8);
    if (s) {
      let u = s.props.children, c = l.map((d) => d === s ? Je.Children.count(u) > 1 ? Je.Children.only(null) : Je.isValidElement(u) ? u.props.children : null : d);
      return (0, C0.jsx)(t, { ...o, ref: i, children: Je.isValidElement(u) ? Je.cloneElement(u, void 0, c) : null });
    }
    return (0, C0.jsx)(t, { ...o, ref: i, children: a });
  });
  return r.displayName = `${e6}.Slot`, r;
}
var N0 = t8("Slot");
function r8(e6) {
  let t = Je.forwardRef((r, n) => {
    let { children: i, ...a } = r;
    if (R4(i) && typeof Uc == "function" && (i = Uc(i._payload)), Je.isValidElement(i)) {
      let o = o8(i), l = a8(a, i.props);
      return i.type !== Je.Fragment && (l.ref = n ? ZC(n, o) : o), Je.cloneElement(i, l);
    }
    return Je.Children.count(i) > 1 ? Je.Children.only(null) : null;
  });
  return t.displayName = `${e6}.SlotClone`, t;
}
var n8 = /* @__PURE__ */ Symbol("radix.slottable");
function i8(e6) {
  return Je.isValidElement(e6) && typeof e6.type == "function" && "__radixId" in e6.type && e6.type.__radixId === n8;
}
function a8(e6, t) {
  let r = { ...t };
  for (let n in t) {
    let i = e6[n], a = t[n];
    /^on[A-Z]/.test(n) ? i && a ? r[n] = (...o) => {
      let l = a(...o);
      return i(...o), l;
    } : i && (r[n] = i) : n === "style" ? r[n] = { ...i, ...a } : n === "className" && (r[n] = [i, a].filter(Boolean).join(" "));
  }
  return { ...e6, ...r };
}
function o8(e6) {
  let t = Object.getOwnPropertyDescriptor(e6.props, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e6.ref : (t = Object.getOwnPropertyDescriptor(e6, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e6.props.ref : e6.props.ref || e6.ref);
}
var g4 = (e6) => typeof e6 == "boolean" ? `${e6}` : e6 === 0 ? "0" : e6;
var v4 = w4;
var l8 = (e6, t) => (r) => {
  var n;
  if (t?.variants == null) return v4(e6, r?.class, r?.className);
  let { variants: i, defaultVariants: a } = t, o = Object.keys(i).map((u) => {
    let c = r?.[u], d = a?.[u];
    if (c === null) return null;
    let f = g4(c) || g4(d);
    return i[u][f];
  }), l = r && Object.entries(r).reduce((u, c) => {
    let [d, f] = c;
    return f === void 0 || (u[d] = f), u;
  }, {}), s = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, c) => {
    let { class: d, className: f, ...p } = c;
    return Object.entries(p).every((v) => {
      let [y, g] = v;
      return Array.isArray(g) ? g.includes({ ...a, ...l }[y]) : { ...a, ...l }[y] === g;
    }) ? [...u, d, f] : u;
  }, []);
  return v4(e6, o, s, r?.class, r?.className);
};
var s8 = l8("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
var L0 = (0, S4.forwardRef)(({ className: e6, variant: t, size: r, asChild: n = false, ...i }, a) => (0, C4.jsx)(n ? N0 : "button", { className: D0(s8({ variant: t, size: r, className: e6 })), ref: a, ...i }));
L0.displayName = "Button";
var u8 = { primary: "border-ds-foreground1 bg-ds-foreground1 text-ds-onPrimary", secondary: "border-transparent bg-ds-background1 text-ds-foreground1 shadow-[0_0_0_1px_var(--ds-hairline)] disabled:bg-ds-background2 disabled:shadow-[0_0_0_1px_var(--ds-hairline)]", ghost: "border-transparent bg-transparent font-semibold text-ds-foreground1 underline [text-underline-position:from-font] disabled:bg-transparent disabled:font-medium", destructive: "border-transparent bg-ds-dangerWash text-ds-danger", success: "border-transparent bg-ds-successWash text-ds-success" };
function c8({ variant: e6 = "primary", fullWidth: t = false, large: r = false, className: n }) {
  return D0("m-px box-border inline-flex h-[var(--ds-control-compact)] cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-text text-sizeBody font-medium leading-none transition-[background-color,border-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.98]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-foreground4", "disabled:cursor-default disabled:border-transparent disabled:bg-ds-muted disabled:text-ds-foreground4 disabled:shadow-none", r ? "h-[var(--ds-control)] rounded-[var(--ds-radius)] px-3.5" : "rounded-[var(--ds-radius-compact)] px-2.5", t && "flex w-[calc(100%-2px)]", u8[e6], n);
}
var P0 = (0, M0.forwardRef)(({ variant: e6, fullWidth: t, large: r, className: n, asChild: i = false, iconBefore: a, iconAfter: o, type: l = "button", children: s, ...u }, c) => {
  let d = c8({ variant: e6, fullWidth: t, large: r, className: n });
  return i ? (0, ql.jsx)(N0, { ref: c, className: d, ...u, children: s }) : (0, ql.jsxs)("button", { ref: c, type: l, className: d, ...u, children: [a, s, o] });
});
P0.displayName = "DsButton";
var _0 = (0, M0.forwardRef)(({ label: e6, className: t, asChild: r = false, type: n = "button", ...i }, a) => (0, ql.jsx)(r ? N0 : "button", { ref: a, type: r ? void 0 : n, "aria-label": e6, title: e6, className: D0("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[var(--ds-radius-compact)] border-0 bg-transparent p-2 leading-none text-ds-ink transition-[background-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.94] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", t), ...i }));
_0.displayName = "DsIconButton";
var Ve = j(te(), 1);
var is = j(te(), 1);
var dd = j(te(), 1);
var Cb = j(te(), 1);
var pi = j(te(), 1);
var Qc = j(te(), 1);
var h5 = j(te(), 1);
var os = j(te(), 1);
var Nn = j(te(), 1);
var yi = j(te(), 1);
var md = j(te(), 1);
var R = j(be(), 1);
var Mt = j(te(), 1);
var _t = j(te(), 1);
var ge = j(be(), 1);
var vd = j(te(), 1);
var ir = j(be(), 1);
var oa = j(te(), 1);
var mi = j(be(), 1);
var im = j(te(), 1);
var H = j(be(), 1);
var ce = j(be(), 1);
var T = j(be(), 1);
var yo = j(te(), 1);
var ze = j(be(), 1);
var Y5 = j(te(), 1);
var Se = j(be(), 1);
var Xl = j(be(), 1);
var e3 = j(te(), 1);
var t3 = j(be(), 1);
var r3 = j(be(), 1);
var de = j(te(), 1);
var ra = j(te(), 1);
var Pt = j(be(), 1);
var us = j(te(), 1);
var ut = j(be(), 1);
var a3 = j(te(), 1);
var ie = j(be(), 1);
var z = j(be(), 1);
var om = j(be(), 1);
var hi = j(be(), 1);
var kd = j(te(), 1);
var me = j(be(), 1);
var Nt = j(be(), 1);
var w3 = j(te(), 1);
var Ce = j(be(), 1);
var x3 = j(te(), 1);
var Lt = j(be(), 1);
var d8 = Object.create;
var wb = Object.defineProperty;
var f8 = Object.getOwnPropertyDescriptor;
var h8 = Object.getOwnPropertyNames;
var p8 = Object.getPrototypeOf;
var m8 = Object.prototype.hasOwnProperty;
var g8 = (e6, t) => () => (t || e6((t = { exports: {} }).exports, t), t.exports);
var v8 = (e6, t, r, n) => {
  if (t && typeof t == "object" || typeof t == "function") for (let i of h8(t)) !m8.call(e6, i) && i !== r && wb(e6, i, { get: () => t[i], enumerable: !(n = f8(t, i)) || n.enumerable });
  return e6;
};
var xb = (e6, t, r) => (r = e6 != null ? d8(p8(e6)) : {}, v8(t || !e6 || !e6.__esModule ? wb(r, "default", { value: e6, enumerable: true }) : r, e6));
var bb = g8((e6, t) => {
  (function() {
    "use strict";
    var r = {}.hasOwnProperty;
    function n() {
      for (var o = "", l = 0; l < arguments.length; l++) {
        var s = arguments[l];
        s && (o = a(o, i(s)));
      }
      return o;
    }
    function i(o) {
      if (typeof o == "string" || typeof o == "number") return o;
      if (typeof o != "object") return "";
      if (Array.isArray(o)) return n.apply(null, o);
      if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) return o.toString();
      var l = "";
      for (var s in o) r.call(o, s) && o[s] && (l = a(l, s));
      return l;
    }
    function a(o, l) {
      return l ? o ? o + " " + l : o + l : o;
    }
    typeof t < "u" && t.exports ? (n.default = n, t.exports = n) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
      return n;
    }) : window.classNames = n;
  })();
});
var zr = (e6) => e6;
var At = (e6) => e6.toLocaleLowerCase();
var ud = { myPick: "My pick", recommended: "Recommended", rangeLegend: "low \xB7 now \xB7 high", noPhoto: "No photo supplied", noData: "No data to display.", noMatches: "No matching items.", chartData: "View chart data", observation: "Observation", observationNumber: (e6) => `Observation ${e6}`, value: "Value", noObservation: "No observation", attribute: "Attribute", price: "Price", was: ", was ", close: "Close", previousPhoto: "Previous photo", nextPhoto: "Next photo", photoCount: (e6, t) => `${e6} of ${t}`, photosOf: (e6) => `Photos of ${e6}`, fullScreen: (e6) => `${e6}, full screen`, view: (e6) => `View ${e6}`, viewAt: (e6) => `View at ${e6}`, buy: "Let\u2019s buy this", buyShort: "Buy this", sending: "Sending\u2026", sentToInstinct: "Sent to Instinct", sent: "Sent", soldOut: "Sold out", retry: "Retry", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked", choose: (e6) => `Choose ${/^[aeiou]/i.test(e6) ? "an" : "a"} ${At(e6)}`, chooseToCheckStock: (e6) => `${ud.choose(e6)} to check stock`, soldOutIn: (e6) => `Sold out in ${e6}`, onlyLeftIn: (e6, t) => `Only ${e6} left in ${t}`, inStockIn: (e6) => `In stock in ${e6}`, inStock: (e6) => `${e6} in stock`, valuesSoldOut: (e6) => `${e6.join(", ")} sold out`, valueSoldOut: (e6, t) => `${e6}, sold out${t ? ` in ${t}` : ""}`, plural: (e6) => /(s|sh|ch|x|z)$/i.test(e6) ? `${e6}es` : /[^aeiou]y$/i.test(e6) ? `${e6.slice(0, -1)}ies` : `${e6}s`, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` and ${e6} more`, loadingState: "Loading saved state\u2026", savingState: "Saving\u2026", savedState: "Saved on this device", unsavedState: "Not saved. Changes last only while this File is open.", wakeAccepted: "Sent to your Instinct", wakeWait: (e6) => `Please wait ${e6} seconds, then retry.`, wakeRetryNow: "You can retry now.", wakeUnconfirmed: "Delivery not confirmed. Retry to check without sending twice.", wakeForbidden: "Sign in as the File owner to send this to your Instinct.", wakeCanceled: "This request was canceled. You can send a new request.", wakeFailed: "This request could not be sent.", wakeUnavailable: "Agent actions are unavailable here.", listAdd: "Add an item", listItem: "Item", listDetail: "Add a detail", listNote: "Add a note", listMore: "More actions", listDelete: "Delete", listOpenLink: "Open link", listEdit: (e6) => `Edit ${e6}`, locale: "en" };
var y8 = { myPick: "Mi elecci\xF3n", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE1x.", noPhoto: "Sin foto", noData: "No hay datos que mostrar.", noMatches: "No hay resultados.", chartData: "Ver los datos del gr\xE1fico", observation: "Observaci\xF3n", observationNumber: (e6) => `Observaci\xF3n ${e6}`, value: "Valor", noObservation: "Sin observaci\xF3n", attribute: "Atributo", price: "Precio", was: ", antes ", close: "Cerrar", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, pantalla completa`, view: (e6) => `Ver ${e6}`, viewAt: (e6) => `Ver en ${e6}`, buy: "Vamos a comprarlo", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado a Instinct", sent: "Enviado", soldOut: "Agotado", retry: "Reintentar", copy: "Copiar", copied: "Copiado", copyFailed: "No se pudo copiar", choose: (e6) => `Elige ${At(e6)}`, chooseToCheckStock: (e6) => `Elige ${At(e6)} para ver la disponibilidad`, soldOutIn: (e6) => `Agotado en ${e6}`, onlyLeftIn: (e6, t) => `Solo quedan ${e6} en ${t}`, inStockIn: (e6) => `Disponible en ${e6}`, inStock: (e6) => `${e6} disponible`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "agotados" : "agotado"}`, valueSoldOut: (e6, t) => `${e6}, agotado${t ? ` en ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` y ${e6} m\xE1s`, loadingState: "Cargando lo guardado\u2026", savingState: "Guardando\u2026", savedState: "Guardado en este dispositivo", unsavedState: "Sin guardar. Los cambios duran solo mientras este File est\xE9 abierto.", wakeAccepted: "Enviado a tu Instinct", wakeWait: (e6) => `Espera ${e6} segundos y vuelve a intentarlo.`, wakeRetryNow: "Ya puedes reintentarlo.", wakeUnconfirmed: "Entrega sin confirmar. Reintenta para comprobarlo sin enviarlo dos veces.", wakeForbidden: "Inicia sesi\xF3n como due\xF1o del File para envi\xE1rselo a tu Instinct.", wakeCanceled: "Se cancel\xF3 esta solicitud. Puedes enviar una nueva.", wakeFailed: "No se pudo enviar esta solicitud.", wakeUnavailable: "Las acciones del agente no est\xE1n disponibles aqu\xED.", listAdd: "A\xF1adir un elemento", listItem: "Elemento", listDetail: "A\xF1adir un detalle", listNote: "A\xF1adir una nota", listMore: "M\xE1s acciones", listDelete: "Eliminar", listOpenLink: "Abrir enlace", listEdit: (e6) => `Editar ${e6}`, locale: "es" };
var w8 = { myPick: "Mon choix", recommended: "Recommand\xE9", rangeLegend: "min \xB7 actuel \xB7 max", noPhoto: "Pas de photo", noData: "Aucune donn\xE9e \xE0 afficher.", noMatches: "Aucun r\xE9sultat.", chartData: "Voir les donn\xE9es du graphique", observation: "Observation", observationNumber: (e6) => `Observation ${e6}`, value: "Valeur", noObservation: "Aucune observation", attribute: "Attribut", price: "Prix", was: ", au lieu de ", close: "Fermer", previousPhoto: "Photo pr\xE9c\xE9dente", nextPhoto: "Photo suivante", photoCount: (e6, t) => `${e6} sur ${t}`, photosOf: (e6) => `Photos de ${e6}`, fullScreen: (e6) => `${e6}, plein \xE9cran`, view: (e6) => `Voir ${e6}`, viewAt: (e6) => `Voir chez ${e6}`, buy: "On l\u2019ach\xE8te", buyShort: "Acheter", sending: "Envoi\u2026", sentToInstinct: "Envoy\xE9 \xE0 Instinct", sent: "Envoy\xE9", soldOut: "\xC9puis\xE9", retry: "R\xE9essayer", copy: "Copier", copied: "Copi\xE9", copyFailed: "Copie impossible", choose: (e6) => `${e6} \xE0 choisir`, chooseToCheckStock: (e6) => `Choisissez ${At(e6)} pour voir le stock`, soldOutIn: (e6) => `\xC9puis\xE9 en ${e6}`, onlyLeftIn: (e6, t) => `Plus que ${e6} en ${t}`, inStockIn: (e6) => `En stock en ${e6}`, inStock: (e6) => `${e6} en stock`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\xE9puis\xE9s" : "\xE9puis\xE9"}`, valueSoldOut: (e6, t) => `${e6}, \xE9puis\xE9${t ? ` en ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` et ${e6} de plus`, loadingState: "Chargement de l\u2019\xE9tat enregistr\xE9\u2026", savingState: "Enregistrement\u2026", savedState: "Enregistr\xE9 sur cet appareil", unsavedState: "Non enregistr\xE9. Les modifications durent tant que ce File reste ouvert.", wakeAccepted: "Envoy\xE9 \xE0 votre Instinct", wakeWait: (e6) => `Attendez ${e6} secondes, puis r\xE9essayez.`, wakeRetryNow: "Vous pouvez r\xE9essayer.", wakeUnconfirmed: "Envoi non confirm\xE9. R\xE9essayez pour v\xE9rifier sans envoyer deux fois.", wakeForbidden: "Connectez-vous en tant que propri\xE9taire du File pour l\u2019envoyer \xE0 votre Instinct.", wakeCanceled: "Cette demande a \xE9t\xE9 annul\xE9e. Vous pouvez en envoyer une nouvelle.", wakeFailed: "Cette demande n\u2019a pas pu \xEAtre envoy\xE9e.", wakeUnavailable: "Les actions de l\u2019agent ne sont pas disponibles ici.", listAdd: "Ajouter un \xE9l\xE9ment", listItem: "\xC9l\xE9ment", listDetail: "Ajouter un d\xE9tail", listNote: "Ajouter une note", listMore: "Plus d\u2019actions", listDelete: "Supprimer", listOpenLink: "Ouvrir le lien", listEdit: (e6) => `Modifier ${e6}`, locale: "fr" };
var x8 = { myPick: "Meine Wahl", recommended: "Empfohlen", rangeLegend: "min. \xB7 aktuell \xB7 max.", noPhoto: "Kein Foto", noData: "Keine Daten vorhanden.", noMatches: "Keine Treffer.", chartData: "Diagrammdaten anzeigen", observation: "Messpunkt", observationNumber: (e6) => `Messpunkt ${e6}`, value: "Wert", noObservation: "Kein Messwert", attribute: "Merkmal", price: "Preis", was: ", vorher ", close: "Schlie\xDFen", previousPhoto: "Vorheriges Foto", nextPhoto: "N\xE4chstes Foto", photoCount: (e6, t) => `${e6} von ${t}`, photosOf: (e6) => `Fotos von ${e6}`, fullScreen: (e6) => `${e6}, Vollbild`, view: (e6) => `${e6} ansehen`, viewAt: (e6) => `Bei ${e6} ansehen`, buy: "Lass es uns kaufen", buyShort: "Kaufen", sending: "Wird gesendet\u2026", sentToInstinct: "An Instinct gesendet", sent: "Gesendet", soldOut: "Ausverkauft", retry: "Erneut versuchen", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert", choose: (e6) => `${e6} w\xE4hlen`, chooseToCheckStock: (e6) => `${e6} w\xE4hlen, um den Bestand zu sehen`, soldOutIn: (e6) => `Ausverkauft in ${e6}`, onlyLeftIn: (e6, t) => `Nur noch ${e6} in ${t}`, inStockIn: (e6) => `Verf\xFCgbar in ${e6}`, inStock: (e6) => `${e6} verf\xFCgbar`, valuesSoldOut: (e6) => `${e6.join(", ")} ausverkauft`, valueSoldOut: (e6, t) => `${e6}, ausverkauft${t ? ` in ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` und ${e6} weitere`, loadingState: "Gespeicherter Stand wird geladen\u2026", savingState: "Wird gespeichert\u2026", savedState: "Auf diesem Ger\xE4t gespeichert", unsavedState: "Nicht gespeichert. \xC4nderungen bleiben nur, solange dieses File offen ist.", wakeAccepted: "An deinen Instinct gesendet", wakeWait: (e6) => `Bitte warte ${e6} Sekunden und versuche es dann erneut.`, wakeRetryNow: "Du kannst es jetzt erneut versuchen.", wakeUnconfirmed: "Zustellung nicht best\xE4tigt. Versuche es erneut, um ohne doppeltes Senden nachzusehen.", wakeForbidden: "Melde dich als Besitzer dieses Files an, um es an deinen Instinct zu senden.", wakeCanceled: "Diese Anfrage wurde abgebrochen. Du kannst eine neue senden.", wakeFailed: "Diese Anfrage konnte nicht gesendet werden.", wakeUnavailable: "Agentenaktionen sind hier nicht verf\xFCgbar.", listAdd: "Eintrag hinzuf\xFCgen", listItem: "Eintrag", listDetail: "Detail hinzuf\xFCgen", listNote: "Notiz hinzuf\xFCgen", listMore: "Weitere Aktionen", listDelete: "L\xF6schen", listOpenLink: "Link \xF6ffnen", listEdit: (e6) => `${e6} bearbeiten`, locale: "de" };
var b8 = { myPick: "La mia scelta", recommended: "Consigliato", rangeLegend: "min \xB7 attuale \xB7 max", noPhoto: "Nessuna foto", noData: "Nessun dato da mostrare.", noMatches: "Nessun risultato.", chartData: "Vedi i dati del grafico", observation: "Osservazione", observationNumber: (e6) => `Osservazione ${e6}`, value: "Valore", noObservation: "Nessuna osservazione", attribute: "Attributo", price: "Prezzo", was: ", prima ", close: "Chiudi", previousPhoto: "Foto precedente", nextPhoto: "Foto successiva", photoCount: (e6, t) => `${e6} di ${t}`, photosOf: (e6) => `Foto di ${e6}`, fullScreen: (e6) => `${e6}, schermo intero`, view: (e6) => `Vedi ${e6}`, viewAt: (e6) => `Vedi su ${e6}`, buy: "Compriamolo", buyShort: "Compra", sending: "Invio\u2026", sentToInstinct: "Inviato a Instinct", sent: "Inviato", soldOut: "Esaurito", retry: "Riprova", copy: "Copia", copied: "Copiato", copyFailed: "Copia bloccata", choose: (e6) => `Scegli ${At(e6)}`, chooseToCheckStock: (e6) => `Scegli ${At(e6)} per vedere la disponibilit\xE0`, soldOutIn: (e6) => `Esaurito in ${e6}`, onlyLeftIn: (e6, t) => `Solo ${e6} rimasti in ${t}`, inStockIn: (e6) => `Disponibile in ${e6}`, inStock: (e6) => `${e6} disponibile`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esauriti" : "esaurito"}`, valueSoldOut: (e6, t) => `${e6}, esaurito${t ? ` in ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` e altri ${e6}`, loadingState: "Caricamento dello stato salvato\u2026", savingState: "Salvataggio\u2026", savedState: "Salvato su questo dispositivo", unsavedState: "Non salvato. Le modifiche durano solo finch\xE9 questo File resta aperto.", wakeAccepted: "Inviato al tuo Instinct", wakeWait: (e6) => `Aspetta ${e6} secondi, poi riprova.`, wakeRetryNow: "Ora puoi riprovare.", wakeUnconfirmed: "Consegna non confermata. Riprova per controllare senza inviare due volte.", wakeForbidden: "Accedi come proprietario del File per inviarlo al tuo Instinct.", wakeCanceled: "Questa richiesta \xE8 stata annullata. Puoi inviarne una nuova.", wakeFailed: "Non \xE8 stato possibile inviare questa richiesta.", wakeUnavailable: "Le azioni dell\u2019agente non sono disponibili qui.", listAdd: "Aggiungi un elemento", listItem: "Elemento", listDetail: "Aggiungi un dettaglio", listNote: "Aggiungi una nota", listMore: "Altre azioni", listDelete: "Elimina", listOpenLink: "Apri link", listEdit: (e6) => `Modifica ${e6}`, locale: "it" };
var k8 = { myPick: "Minha escolha", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 atual \xB7 m\xE1x.", noPhoto: "Sem foto", noData: "N\xE3o h\xE1 dados para mostrar.", noMatches: "Nenhum resultado.", chartData: "Ver os dados do gr\xE1fico", observation: "Observa\xE7\xE3o", observationNumber: (e6) => `Observa\xE7\xE3o ${e6}`, value: "Valor", noObservation: "Sem observa\xE7\xE3o", attribute: "Atributo", price: "Pre\xE7o", was: ", antes ", close: "Fechar", previousPhoto: "Foto anterior", nextPhoto: "Pr\xF3xima foto", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, tela cheia`, view: (e6) => `Ver ${e6}`, viewAt: (e6) => `Ver em ${e6}`, buy: "Vamos comprar", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado ao Instinct", sent: "Enviado", soldOut: "Esgotado", retry: "Tentar de novo", copy: "Copiar", copied: "Copiado", copyFailed: "C\xF3pia bloqueada", choose: (e6) => `Selecione ${At(e6)}`, chooseToCheckStock: (e6) => `Selecione ${At(e6)} para ver o estoque`, soldOutIn: (e6) => `Esgotado em ${e6}`, onlyLeftIn: (e6, t) => `S\xF3 restam ${e6} em ${t}`, inStockIn: (e6) => `Dispon\xEDvel em ${e6}`, inStock: (e6) => `${e6} dispon\xEDvel`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esgotados" : "esgotado"}`, valueSoldOut: (e6, t) => `${e6}, esgotado${t ? ` em ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} em ${t}`, andMore: (e6) => ` e mais ${e6}`, loadingState: "Carregando o que foi salvo\u2026", savingState: "Salvando\u2026", savedState: "Salvo neste dispositivo", unsavedState: "N\xE3o salvo. As altera\xE7\xF5es duram s\xF3 enquanto este File estiver aberto.", wakeAccepted: "Enviado ao seu Instinct", wakeWait: (e6) => `Aguarde ${e6} segundos e tente de novo.`, wakeRetryNow: "Voc\xEA j\xE1 pode tentar de novo.", wakeUnconfirmed: "Entrega n\xE3o confirmada. Tente de novo para verificar sem enviar duas vezes.", wakeForbidden: "Entre como dono do File para enviar isto ao seu Instinct.", wakeCanceled: "Esta solicita\xE7\xE3o foi cancelada. Voc\xEA pode enviar uma nova.", wakeFailed: "N\xE3o foi poss\xEDvel enviar esta solicita\xE7\xE3o.", wakeUnavailable: "As a\xE7\xF5es do agente n\xE3o est\xE3o dispon\xEDveis aqui.", listAdd: "Adicionar um item", listItem: "Item", listDetail: "Adicionar um detalhe", listNote: "Adicionar uma nota", listMore: "Mais a\xE7\xF5es", listDelete: "Excluir", listOpenLink: "Abrir link", listEdit: (e6) => `Editar ${e6}`, locale: "pt" };
var E8 = { myPick: "La meva tria", recommended: "Recomanat", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE0x.", noPhoto: "Sense foto", noData: "No hi ha dades per mostrar.", noMatches: "Cap resultat.", chartData: "Mostra les dades del gr\xE0fic", observation: "Observaci\xF3", observationNumber: (e6) => `Observaci\xF3 ${e6}`, value: "Valor", noObservation: "Sense observaci\xF3", attribute: "Atribut", price: "Preu", was: ", abans ", close: "Tanca", previousPhoto: "Foto anterior", nextPhoto: "Foto seg\xFCent", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, pantalla completa`, view: (e6) => `Mostra ${e6}`, viewAt: (e6) => `Mostra a ${e6}`, buy: "Comprem-ho", buyShort: "Compra", sending: "S\u2019est\xE0 enviant\u2026", sentToInstinct: "Enviat a Instinct", sent: "Enviat", soldOut: "Esgotat", retry: "Torna-ho a provar", copy: "Copia", copied: "Copiat", copyFailed: "No s\u2019ha pogut copiar", choose: (e6) => `Tria ${At(e6)}`, chooseToCheckStock: (e6) => `Tria ${At(e6)} per veure la disponibilitat`, soldOutIn: (e6) => `Esgotat en ${e6}`, onlyLeftIn: (e6, t) => `Nom\xE9s en queden ${e6} en ${t}`, inStockIn: (e6) => `Disponible en ${e6}`, inStock: (e6) => `${e6} disponible`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esgotats" : "esgotat"}`, valueSoldOut: (e6, t) => `${e6}, esgotat${t ? ` en ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` i ${e6} m\xE9s`, loadingState: "S\u2019est\xE0 carregant l\u2019estat desat\u2026", savingState: "S\u2019est\xE0 desant\u2026", savedState: "Desat en aquest dispositiu", unsavedState: "No desat. Els canvis nom\xE9s duren mentre aquest File estigui obert.", wakeAccepted: "Enviat al teu Instinct", wakeWait: (e6) => `Espera ${e6} segons i torna-ho a provar.`, wakeRetryNow: "Ja ho pots tornar a provar.", wakeUnconfirmed: "Lliurament no confirmat. Torna-ho a provar per comprovar-ho sense enviar-ho dues vegades.", wakeForbidden: "Inicia la sessi\xF3 com a propietari del File per enviar-ho al teu Instinct.", wakeCanceled: "S\u2019ha cancel\xB7lat aquesta sol\xB7licitud. Pots enviar-ne una de nova.", wakeFailed: "No s\u2019ha pogut enviar aquesta sol\xB7licitud.", wakeUnavailable: "Les accions de l\u2019agent no estan disponibles aqu\xED.", listAdd: "Afegeix un element", listItem: "Element", listDetail: "Afegeix un detall", listNote: "Afegeix una nota", listMore: "M\xE9s accions", listDelete: "Suprimeix", listOpenLink: "Obre l\u2019enlla\xE7", listEdit: (e6) => `Edita ${e6}`, locale: "ca" };
var R8 = { myPick: "Mijn keuze", recommended: "Aanbevolen", rangeLegend: "laag \xB7 nu \xB7 hoog", noPhoto: "Geen foto", noData: "Geen gegevens om te tonen.", noMatches: "Geen resultaten.", chartData: "Grafiekgegevens bekijken", observation: "Meting", observationNumber: (e6) => `Meting ${e6}`, value: "Waarde", noObservation: "Geen meting", attribute: "Kenmerk", price: "Prijs", was: ", was ", close: "Sluiten", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", photoCount: (e6, t) => `${e6} van ${t}`, photosOf: (e6) => `Foto\u2019s van ${e6}`, fullScreen: (e6) => `${e6}, volledig scherm`, view: (e6) => `${e6} bekijken`, viewAt: (e6) => `Bekijken bij ${e6}`, buy: "Laten we dit kopen", buyShort: "Kopen", sending: "Versturen\u2026", sentToInstinct: "Naar Instinct gestuurd", sent: "Verstuurd", soldOut: "Uitverkocht", retry: "Opnieuw", copy: "Kopi\xEBren", copied: "Gekopieerd", copyFailed: "Kopi\xEBren geblokkeerd", choose: (e6) => `Kies ${At(e6)}`, chooseToCheckStock: (e6) => `Kies ${At(e6)} om de voorraad te zien`, soldOutIn: (e6) => `Uitverkocht in ${e6}`, onlyLeftIn: (e6, t) => `Nog maar ${e6} in ${t}`, inStockIn: (e6) => `Op voorraad in ${e6}`, inStock: (e6) => `${e6} op voorraad`, valuesSoldOut: (e6) => `${e6.join(", ")} uitverkocht`, valueSoldOut: (e6, t) => `${e6}, uitverkocht${t ? ` in ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` en nog ${e6}`, loadingState: "Opgeslagen stand laden\u2026", savingState: "Opslaan\u2026", savedState: "Opgeslagen op dit apparaat", unsavedState: "Niet opgeslagen. Wijzigingen blijven alleen zolang dit File open is.", wakeAccepted: "Naar je Instinct gestuurd", wakeWait: (e6) => `Wacht ${e6} seconden en probeer het dan opnieuw.`, wakeRetryNow: "Je kunt het nu opnieuw proberen.", wakeUnconfirmed: "Bezorging niet bevestigd. Probeer opnieuw om te controleren zonder dubbel te versturen.", wakeForbidden: "Log in als eigenaar van dit File om dit naar je Instinct te sturen.", wakeCanceled: "Dit verzoek is geannuleerd. Je kunt een nieuw verzoek sturen.", wakeFailed: "Dit verzoek kon niet worden verstuurd.", wakeUnavailable: "Agentacties zijn hier niet beschikbaar.", listAdd: "Item toevoegen", listItem: "Item", listDetail: "Detail toevoegen", listNote: "Notitie toevoegen", listMore: "Meer acties", listDelete: "Verwijderen", listOpenLink: "Link openen", listEdit: (e6) => `${e6} bewerken`, locale: "nl" };
var S8 = { myPick: "Alegerea mea", recommended: "Recomandat", rangeLegend: "min. \xB7 acum \xB7 max.", noPhoto: "F\u0103r\u0103 fotografie", noData: "Nu exist\u0103 date de afi\u0219at.", noMatches: "Niciun rezultat.", chartData: "Vezi datele graficului", observation: "Observa\u021Bie", observationNumber: (e6) => `Observa\u021Bia ${e6}`, value: "Valoare", noObservation: "F\u0103r\u0103 observa\u021Bie", attribute: "Atribut", price: "Pre\u021B", was: ", \xEEnainte ", close: "\xCEnchide", previousPhoto: "Fotografia anterioar\u0103", nextPhoto: "Fotografia urm\u0103toare", photoCount: (e6, t) => `${e6} din ${t}`, photosOf: (e6) => `Fotografii cu ${e6}`, fullScreen: (e6) => `${e6}, ecran complet`, view: (e6) => `Vezi ${e6}`, viewAt: (e6) => `Vezi la ${e6}`, buy: "Hai s\u0103-l cump\u0103r\u0103m", buyShort: "Cump\u0103r\u0103", sending: "Se trimite\u2026", sentToInstinct: "Trimis la Instinct", sent: "Trimis", soldOut: "Epuizat", retry: "Re\xEEncearc\u0103", copy: "Copiaz\u0103", copied: "Copiat", copyFailed: "Copiere blocat\u0103", choose: (e6) => `Alege ${At(e6)}`, chooseToCheckStock: (e6) => `Alege ${At(e6)} ca s\u0103 vezi stocul`, soldOutIn: (e6) => `Epuizat \xEEn ${e6}`, onlyLeftIn: (e6, t) => `Doar ${e6} r\u0103mase \xEEn ${t}`, inStockIn: (e6) => `\xCEn stoc \xEEn ${e6}`, inStock: (e6) => `${e6} \xEEn stoc`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "epuizate" : "epuizat"}`, valueSoldOut: (e6, t) => `${e6}, epuizat${t ? ` \xEEn ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} \xEEn ${t}`, andMore: (e6) => ` \u0219i \xEEnc\u0103 ${e6}`, loadingState: "Se \xEEncarc\u0103 starea salvat\u0103\u2026", savingState: "Se salveaz\u0103\u2026", savedState: "Salvat pe acest dispozitiv", unsavedState: "Nesalvat. Modific\u0103rile r\u0103m\xE2n doar c\xE2t timp acest File e deschis.", wakeAccepted: "Trimis c\u0103tre Instinctul t\u0103u", wakeWait: (e6) => `A\u0219teapt\u0103 ${e6} secunde, apoi re\xEEncearc\u0103.`, wakeRetryNow: "Po\u021Bi re\xEEncerca acum.", wakeUnconfirmed: "Livrare neconfirmat\u0103. Re\xEEncearc\u0103 pentru a verifica f\u0103r\u0103 a trimite de dou\u0103 ori.", wakeForbidden: "Conecteaz\u0103-te ca proprietar al File-ului ca s\u0103-l trimi\u021Bi c\u0103tre Instinctul t\u0103u.", wakeCanceled: "Cererea a fost anulat\u0103. Po\u021Bi trimite una nou\u0103.", wakeFailed: "Cererea nu a putut fi trimis\u0103.", wakeUnavailable: "Ac\u021Biunile agentului nu sunt disponibile aici.", listAdd: "Adaug\u0103 un element", listItem: "Element", listDetail: "Adaug\u0103 un detaliu", listNote: "Adaug\u0103 o not\u0103", listMore: "Mai multe ac\u021Biuni", listDelete: "\u0218terge", listOpenLink: "Deschide linkul", listEdit: (e6) => `Editeaz\u0103 ${e6}`, locale: "ro" };
var C8 = { myPick: "\u041C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440", recommended: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E", rangeLegend: "\u043C\u0438\u043D. \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 \xB7 \u043C\u0430\u043A\u0441.", noPhoto: "\u041D\u0435\u0442 \u0444\u043E\u0442\u043E", noData: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445.", noMatches: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", chartData: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", observation: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435", observationNumber: (e6) => `\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 ${e6}`, value: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", noObservation: "\u041D\u0435\u0442 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F", attribute: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440", price: "\u0426\u0435\u043D\u0430", was: ", \u0431\u044B\u043B\u043E ", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", previousPhoto: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", nextPhoto: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", photoCount: (e6, t) => `${e6} \u0438\u0437 ${t}`, photosOf: (e6) => `\u0424\u043E\u0442\u043E: ${e6}`, fullScreen: (e6) => `${e6}, \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D`, view: (e6) => `\u041E\u0442\u043A\u0440\u044B\u0442\u044C ${e6}`, viewAt: (e6) => `\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 ${e6}`, buy: "\u0414\u0430\u0432\u0430\u0439 \u043A\u0443\u043F\u0438\u043C", buyShort: "\u041A\u0443\u043F\u0438\u0442\u044C", sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026", sentToInstinct: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432 Instinct", sent: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E", soldOut: "\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438", retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", copyFailed: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E", choose: (e6) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${At(e6)}`, chooseToCheckStock: (e6) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${At(e6)}, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435`, soldOutIn: (e6) => `\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e6}`, onlyLeftIn: (e6, t) => `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${e6}: ${t}`, inStockIn: (e6) => `\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e6}`, inStock: (e6) => `${e6} \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valuesSoldOut: (e6) => `${e6.join(", ")} \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valueSoldOut: (e6, t) => `${e6}, \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438${t ? ` (${t})` : ""}`, plural: zr, optionIn: (e6, t) => `${e6}: ${t}`, andMore: (e6) => ` \u0438 \u0435\u0449\u0451 ${e6}`, loadingState: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E\u2026", savingState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026", savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", unsavedState: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u043F\u043E\u043A\u0430 \u044D\u0442\u043E\u0442 File \u043E\u0442\u043A\u0440\u044B\u0442.", wakeAccepted: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432\u0430\u0448\u0435\u043C\u0443 Instinct", wakeWait: (e6) => `\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 ${e6} \u0441 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.`, wakeRetryNow: "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.", wakeUnconfirmed: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438.", wakeForbidden: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043A\u0430\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 File, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u043E \u0432\u0430\u0448\u0435\u043C\u0443 Instinct.", wakeCanceled: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439.", wakeFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.", wakeUnavailable: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0433\u0435\u043D\u0442\u0430 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", listAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u043D\u043A\u0442", listItem: "\u041F\u0443\u043D\u043A\u0442", listDetail: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044C", listNote: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", listMore: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", listDelete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", listOpenLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", listEdit: (e6) => `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB${e6}\xBB`, locale: "ru" };
var D4 = { myPick: "\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D9", recommended: "\u05DE\u05D5\u05DE\u05DC\u05E5", rangeLegend: "\u05DE\u05D9\u05E0\u05D9\u05DE\u05D5\u05DD \xB7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05DE\u05E7\u05E1\u05D9\u05DE\u05D5\u05DD", noPhoto: "\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4", noData: "\u05D0\u05D9\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4.", noMatches: "\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA.", chartData: "\u05D4\u05E6\u05D2\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05E8\u05E9\u05D9\u05DD", observation: "\u05DE\u05D3\u05D9\u05D3\u05D4", observationNumber: (e6) => `\u05DE\u05D3\u05D9\u05D3\u05D4 ${e6}`, value: "\u05E2\u05E8\u05DA", noObservation: "\u05D0\u05D9\u05DF \u05DE\u05D3\u05D9\u05D3\u05D4", attribute: "\u05DE\u05D0\u05E4\u05D9\u05D9\u05DF", price: "\u05DE\u05D7\u05D9\u05E8", was: ", \u05D1\u05DE\u05E7\u05D5\u05DD ", close: "\u05E1\u05D2\u05D9\u05E8\u05D4", previousPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05E7\u05D5\u05D3\u05DE\u05EA", nextPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4", photoCount: (e6, t) => `${e6} \u05DE\u05EA\u05D5\u05DA ${t}`, photosOf: (e6) => `\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC ${e6}`, fullScreen: (e6) => `${e6}, \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0`, view: (e6) => `\u05D4\u05E6\u05D2\u05EA ${e6}`, viewAt: (e6) => `\u05DC\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1-${e6}`, buy: "\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E7\u05E0\u05D4 \u05D0\u05EA \u05D6\u05D4", buyShort: "\u05DC\u05E7\u05E0\u05D5\u05EA", sending: "\u05E9\u05D5\u05DC\u05D7\u2026", sentToInstinct: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct", sent: "\u05E0\u05E9\u05DC\u05D7", soldOut: "\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9", retry: "\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1", copy: "\u05D4\u05E2\u05EA\u05E7\u05D4", copied: "\u05D4\u05D5\u05E2\u05EA\u05E7", copyFailed: "\u05D4\u05D4\u05E2\u05EA\u05E7\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4", choose: (e6) => `\u05D1\u05D7\u05E8\u05D5 ${e6}`, chooseToCheckStock: (e6) => `\u05D1\u05D7\u05E8\u05D5 ${e6} \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05DC\u05D0\u05D9`, soldOutIn: (e6) => `\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9 \u05D1-${e6}`, onlyLeftIn: (e6, t) => `\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E8\u05E7 ${e6} \u05D1-${t}`, inStockIn: (e6) => `\u05D1\u05DE\u05DC\u05D0\u05D9 \u05D1-${e6}`, inStock: (e6) => `${e6} \u05D1\u05DE\u05DC\u05D0\u05D9`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\u05D0\u05D6\u05DC\u05D5" : "\u05D0\u05D6\u05DC"}`, valueSoldOut: (e6, t) => `${e6}, \u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9${t ? ` \u05D1-${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} \u05D1-${t}`, andMore: (e6) => ` \u05D5\u05E2\u05D5\u05D3 ${e6}`, loadingState: "\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E8\u2026", savingState: "\u05E9\u05D5\u05DE\u05E8\u2026", savedState: "\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4", unsavedState: "\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4-File \u05E4\u05EA\u05D5\u05D7.", wakeAccepted: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct \u05E9\u05DC\u05DA", wakeWait: (e6) => `\u05D9\u05E9 \u05DC\u05D4\u05DE\u05EA\u05D9\u05DF ${e6} \u05E9\u05E0\u05D9\u05D5\u05EA \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.`, wakeRetryNow: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05E2\u05DB\u05E9\u05D9\u05D5.", wakeUnconfirmed: "\u05D4\u05DE\u05E1\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", wakeForbidden: "\u05D9\u05E9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05D1\u05E2\u05DC\u05D9\u05DD \u05E9\u05DC \u05D4-File \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D6\u05D4 \u05DC-Instinct \u05E9\u05DC\u05DA.", wakeCanceled: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D1\u05E7\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4.", wakeFailed: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4.", wakeUnavailable: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D4\u05E1\u05D5\u05DB\u05DF \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF.", listAdd: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D9\u05D8", listItem: "\u05E4\u05E8\u05D9\u05D8", listDetail: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D8", listNote: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05E2\u05E8\u05D4", listMore: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA", listDelete: "\u05DE\u05D7\u05D9\u05E7\u05D4", listOpenLink: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8", listEdit: (e6) => `\u05E2\u05E8\u05D9\u05DB\u05EA ${e6}`, locale: "he" };
var D8 = { myPick: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A", recommended: "\u0645\u0648\u0635\u0649 \u0628\u0647", rangeLegend: "\u0627\u0644\u0623\u062F\u0646\u0649 \xB7 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 \u0627\u0644\u0623\u0639\u0644\u0649", noPhoto: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629", noData: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0639\u0631\u0636\u0647\u0627.", noMatches: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C.", chartData: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645", observation: "\u0642\u064A\u0627\u0633", observationNumber: (e6) => `\u0627\u0644\u0642\u064A\u0627\u0633 ${e6}`, value: "\u0627\u0644\u0642\u064A\u0645\u0629", noObservation: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0642\u064A\u0627\u0633", attribute: "\u0627\u0644\u062E\u0627\u0635\u064A\u0629", price: "\u0627\u0644\u0633\u0639\u0631", was: "\u060C \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 ", close: "\u0625\u063A\u0644\u0627\u0642", previousPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629", nextPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629", photoCount: (e6, t) => `${e6} \u0645\u0646 ${t}`, photosOf: (e6) => `\u0635\u0648\u0631 ${e6}`, fullScreen: (e6) => `${e6}\u060C \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629`, view: (e6) => `\u0639\u0631\u0636 ${e6}`, viewAt: (e6) => `\u0639\u0631\u0636 \u0644\u062F\u0649 ${e6}`, buy: "\u0644\u0646\u0634\u062A\u0631\u0650 \u0647\u0630\u0627", buyShort: "\u0634\u0631\u0627\u0621", sending: "\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026", sentToInstinct: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct", sent: "\u0623\u064F\u0631\u0633\u0644", soldOut: "\u0646\u0641\u062F", retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629", copy: "\u0646\u0633\u062E", copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E", copyFailed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E", choose: (e6) => `\u0627\u062E\u062A\u0631 ${e6}`, chooseToCheckStock: (e6) => `\u0627\u062E\u062A\u0631 ${e6} \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0641\u0631`, soldOutIn: (e6) => `\u0646\u0641\u062F \u0641\u064A ${e6}`, onlyLeftIn: (e6, t) => `\u0628\u0642\u064A ${e6} \u0641\u0642\u0637 \u0641\u064A ${t}`, inStockIn: (e6) => `\u0645\u062A\u0648\u0641\u0631 \u0641\u064A ${e6}`, inStock: (e6) => `${e6} \u0645\u062A\u0648\u0641\u0631`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\u0646\u0641\u062F\u062A" : "\u0646\u0641\u062F"}`, valueSoldOut: (e6, t) => `${e6}\u060C \u0646\u0641\u062F${t ? ` \u0641\u064A ${t}` : ""}`, plural: zr, optionIn: (e6, t) => `${e6} \u0641\u064A ${t}`, andMore: (e6) => ` \u0648${e6} \u0623\u062E\u0631\u0649`, loadingState: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u2026", savingState: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026", savedState: "\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", unsavedState: "\u063A\u064A\u0631 \u0645\u062D\u0641\u0648\u0638. \u062A\u0628\u0642\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0627 \u062F\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0640 File \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0641\u0642\u0637.", wakeAccepted: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct \u0627\u0644\u062E\u0627\u0635 \u0628\u0643", wakeWait: (e6) => `\u0627\u0646\u062A\u0638\u0631 ${e6} \u062B\u0627\u0646\u064A\u0629\u060C \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.`, wakeRetryNow: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", wakeUnconfirmed: "\u0644\u0645 \u064A\u062A\u0623\u0643\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u062F\u0648\u0646 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0631\u062A\u064A\u0646.", wakeForbidden: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0635\u0641\u062A\u0643 \u0645\u0627\u0644\u0643 \u0627\u0644\u0640 File \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0625\u0644\u0649 Instinct \u0627\u0644\u062E\u0627\u0635 \u0628\u0643.", wakeCanceled: "\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F.", wakeFailed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.", wakeUnavailable: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0643\u064A\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627.", listAdd: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631", listItem: "\u0639\u0646\u0635\u0631", listDetail: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0635\u064A\u0644", listNote: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0627\u062D\u0638\u0629", listMore: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0623\u062E\u0631\u0649", listDelete: "\u062D\u0630\u0641", listOpenLink: "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637", listEdit: (e6) => `\u062A\u0639\u062F\u064A\u0644 ${e6}`, locale: "ar" };
var N8 = new Map(Object.entries({ en: ud, es: y8, fr: w8, de: x8, it: b8, pt: k8, ca: E8, nl: R8, ro: S8, ru: C8, he: D4, iw: D4, ar: D8 }));
function kb(e6) {
  return N8.get((e6 ?? "").toLowerCase().split("-")[0]) ?? ud;
}
var L8 = /* @__PURE__ */ new Set(["he", "iw", "ar", "fa", "ur"]);
function Eb(e6) {
  return L8.has((e6 ?? "").toLowerCase().split("-")[0]) ? "rtl" : "auto";
}
var cd = (0, is.createContext)(ud);
function he() {
  return (0, is.useContext)(cd);
}
function lm(e6) {
  let t = (0, is.useContext)(cd);
  return e6 ? kb(e6) : t;
}
var Zc = () => window.instinctFile;
function sm() {
  let [e6, t] = (0, Ve.useState)({ ready: false, isOwnerUser: false });
  return (0, Ve.useEffect)(() => {
    let r = false, n = Zc();
    if (!n?.request) {
      t({ ready: true, isOwnerUser: false });
      return;
    }
    return n.request("context", null).then((i) => {
      r || t({ ready: true, isOwnerUser: i.isOwnerUser === true });
    }), () => {
      r = true;
    };
  }, []), e6;
}
function M8(e6, t) {
  let r = he(), [n, i] = (0, Ve.useState)({ scope: { key: e6, initialValue: t }, value: t, status: "loading", ready: false });
  n.scope.key !== e6 && i({ scope: { key: e6, initialValue: t }, value: t, status: "loading", ready: false });
  let { scope: a, value: o, status: l, ready: s } = n, u = (0, Ve.useRef)(null), c = (0, Ve.useCallback)((p) => {
    i((v) => v.scope === a ? { ...v, ...p } : v);
  }, [a]);
  (0, Ve.useEffect)(() => {
    let p = { scope: a, value: a.initialValue, hydrated: false, sequence: 0 };
    u.current = p;
    let v = Zc(), y = (g) => {
      if (u.current !== p) return;
      let m = a.initialValue;
      try {
        typeof g.value == "string" && (m = JSON.parse(g.value));
      } catch {
        g = { status: "invalid" };
      }
      p.value = m, p.hydrated = g.status === "saved" || g.status === "memory", c({ value: m, status: g.status ?? "memory", ready: true });
    };
    return v?.request ? v.request("local.read", { key: a.key }).then(y) : y({ status: "memory" }), () => {
      u.current === p && (u.current = null);
    };
  }, [a, c]);
  let d = (0, Ve.useCallback)((p) => {
    let v = u.current;
    if (!s || v?.scope !== a) return;
    let y = typeof p == "function" ? p(v.value) : p;
    v.value = y;
    let g = ++v.sequence, m;
    try {
      if (m = JSON.stringify(y), m === void 0) throw new Error("Invalid local state");
    } catch {
      c({ value: y, status: "invalid" });
      return;
    }
    let h = Zc();
    if (!h?.request || !v.hydrated) {
      c({ value: y, status: "memory" });
      return;
    }
    c({ value: y, status: "saving" }), h.request("local.write", { key: a.key, value: m }).then((w) => {
      u.current === v && v.sequence === g && c({ status: w.status ?? "unknown" });
    });
  }, [a, s, c]), f = l === "loading" ? r.loadingState : l === "saving" ? r.savingState : l === "saved" ? r.savedState : r.unsavedState;
  return [o, d, { ready: s, status: l, message: f }];
}
function Rb() {
  let e6 = he(), [t, r] = (0, Ve.useState)("idle"), [n, i] = (0, Ve.useState)(0), a = (0, Ve.useRef)(null), o = (0, Ve.useRef)(null), l = (0, Ve.useRef)(0), s = (0, Ve.useRef)(true);
  (0, Ve.useEffect)(() => (s.current = true, () => {
    s.current = false;
  }), []), (0, Ve.useEffect)(() => {
    if (n <= 0) return;
    let p = setTimeout(() => i(Math.max(0, l.current - Date.now())), Math.min(1e3, n));
    return () => clearTimeout(p);
  }, [n]);
  let u = (0, Ve.useCallback)((p) => {
    if (o.current) return o.current;
    if (Date.now() < l.current) return Promise.resolve({ status: "rate_limited", retryAfterMs: l.current - Date.now() });
    let v = Zc();
    if (!v?.request) return a.current = null, r("unavailable"), Promise.resolve({ status: "unavailable" });
    r("sending");
    let y = v.request("wake", p).then((g) => {
      if (!s.current) return g;
      let m = g.status ?? "unknown";
      r(m);
      let h = g.retryAfterMs ?? 0;
      return l.current = Date.now() + h, i(h), (m === "accepted" || m === "forbidden" || m === "invalid" || m === "conflict" || m === "canceled" || m === "unavailable") && (a.current = null), g;
    }).finally(() => {
      o.current = null;
    });
    return o.current = y, y;
  }, []), c = (0, Ve.useCallback)((p) => {
    if (o.current) return o.current;
    if (a.current) return Promise.resolve({ status: "retry_required" });
    let v;
    try {
      if (v = JSON.stringify(p.content), v === void 0 || new TextEncoder().encode(v).length > 16 * 1024) throw new Error("Invalid wake content");
    } catch {
      return r("invalid"), Promise.resolve({ status: "invalid" });
    }
    let y = { operationId: crypto.randomUUID(), content: v };
    return a.current = y, u(y);
  }, [u]), d = (0, Ve.useCallback)(() => a.current ? u(a.current) : Promise.resolve({ status: "idle" }), [u]), f = t === "idle" ? "" : t === "sending" ? e6.sending : t === "accepted" ? e6.wakeAccepted : t === "rate_limited" ? n > 0 ? e6.wakeWait(Math.ceil(n / 1e3)) : e6.wakeRetryNow : t === "unknown" ? e6.wakeUnconfirmed : t === "forbidden" ? e6.wakeForbidden : t === "canceled" ? e6.wakeCanceled : t === "invalid" || t === "conflict" ? e6.wakeFailed : e6.wakeUnavailable;
  return { wakeAgent: c, retry: d, busy: t === "sending", status: t, message: f, retryAfterMs: n, canRetry: t === "unknown" || t === "rate_limited" };
}
var P8 = "root";
var _8 = "Region";
var um = "Collection";
var cm = "Item";
var A8 = /^\/_live\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/;
function T8() {
  return { values: {}, nodes: { [P8]: { type: _8, props: {}, children: [] } } };
}
function F8(e6, t) {
  return Object.keys(e6.nodes).find((r) => e6.nodes[r].children.includes(t));
}
function Sb(e6, t) {
  let r = e6[t];
  delete e6[t];
  for (let n of r.children) Sb(e6, n);
}
function Hc(e6, t) {
  if (t.op === "set") return { ...e6, values: { ...e6.values, [t.key]: t.value } };
  if (t.op === "add") {
    if (e6.nodes[t.id]) return e6;
    let i = { ...e6.nodes, [t.id]: { type: t.type, props: t.props ?? {}, children: [] } };
    if (!t.parent) return { ...e6, nodes: i };
    let a = e6.nodes[t.parent], o = t.after ? a.children.indexOf(t.after) + 1 : a.children.length;
    return i[t.parent] = { ...a, children: [...a.children.slice(0, o), t.id, ...a.children.slice(o)] }, { ...e6, nodes: i };
  }
  if (t.op === "update") {
    let i = { ...e6.nodes[t.id].props };
    for (let [a, o] of Object.entries(t.props)) o === null ? delete i[a] : i[a] = o;
    return { ...e6, nodes: { ...e6.nodes, [t.id]: { ...e6.nodes[t.id], props: i } } };
  }
  if (!e6.nodes[t.id]) return e6;
  let r = { ...e6.nodes }, n = F8(e6, t.id);
  return n && (r[n] = { ...r[n], children: r[n].children.filter((i) => i !== t.id) }), Sb(r, t.id), { ...e6, nodes: r };
}
function Xc(e6, t) {
  return e6 == null || t == null ? NaN : e6 < t ? -1 : e6 > t ? 1 : e6 >= t ? 0 : NaN;
}
function $8(e6, t) {
  return e6 == null || t == null ? NaN : t < e6 ? -1 : t > e6 ? 1 : t >= e6 ? 0 : NaN;
}
function Db(e6) {
  let t, r, n;
  e6.length !== 2 ? (t = Xc, r = (l, s) => Xc(e6(l), s), n = (l, s) => e6(l) - s) : (t = e6 === Xc || e6 === $8 ? e6 : z8, r = e6, n = e6);
  function i(l, s, u = 0, c = l.length) {
    if (u < c) {
      if (t(s, s) !== 0) return c;
      do {
        let d = u + c >>> 1;
        r(l[d], s) < 0 ? u = d + 1 : c = d;
      } while (u < c);
    }
    return u;
  }
  function a(l, s, u = 0, c = l.length) {
    if (u < c) {
      if (t(s, s) !== 0) return c;
      do {
        let d = u + c >>> 1;
        r(l[d], s) <= 0 ? u = d + 1 : c = d;
      } while (u < c);
    }
    return u;
  }
  function o(l, s, u = 0, c = l.length) {
    let d = i(l, s, u, c - 1);
    return d > u && n(l[d - 1], s) > -n(l[d], s) ? d - 1 : d;
  }
  return { left: i, center: o, right: a };
}
function z8() {
  return 0;
}
function O8(e6) {
  return e6 === null ? NaN : +e6;
}
var Nb = Db(Xc);
var I8 = Nb.right;
var EL = Nb.left;
var RL = Db(O8).center;
var j8 = I8;
var N4 = class extends Map {
  constructor(e6, t = B8) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: t } }), e6 != null) for (let [r, n] of e6) this.set(r, n);
  }
  get(e6) {
    return super.get(L4(this, e6));
  }
  has(e6) {
    return super.has(L4(this, e6));
  }
  set(e6, t) {
    return super.set(U8(this, e6), t);
  }
  delete(e6) {
    return super.delete(H8(this, e6));
  }
};
function L4({ _intern: e6, _key: t }, r) {
  let n = t(r);
  return e6.has(n) ? e6.get(n) : r;
}
function U8({ _intern: e6, _key: t }, r) {
  let n = t(r);
  return e6.has(n) ? e6.get(n) : (e6.set(n, r), r);
}
function H8({ _intern: e6, _key: t }, r) {
  let n = t(r);
  return e6.has(n) && (r = e6.get(n), e6.delete(n)), r;
}
function B8(e6) {
  return e6 !== null && typeof e6 == "object" ? e6.valueOf() : e6;
}
var B0 = Math.sqrt(50);
var V0 = Math.sqrt(10);
var W0 = Math.sqrt(2);
function V8(e6, t, r) {
  var n, i = -1, a, o, l;
  if (t = +t, e6 = +e6, r = +r, e6 === t && r > 0) return [e6];
  if ((n = t < e6) && (a = e6, e6 = t, t = a), (l = Lb(e6, t, r)) === 0 || !isFinite(l)) return [];
  if (l > 0) {
    let s = Math.round(e6 / l), u = Math.round(t / l);
    for (s * l < e6 && ++s, u * l > t && --u, o = new Array(a = u - s + 1); ++i < a; ) o[i] = (s + i) * l;
  } else {
    l = -l;
    let s = Math.round(e6 * l), u = Math.round(t * l);
    for (s / l < e6 && ++s, u / l > t && --u, o = new Array(a = u - s + 1); ++i < a; ) o[i] = (s + i) / l;
  }
  return n && o.reverse(), o;
}
function Lb(e6, t, r) {
  var n = (t - e6) / Math.max(0, r), i = Math.floor(Math.log(n) / Math.LN10), a = n / Math.pow(10, i);
  return i >= 0 ? (a >= B0 ? 10 : a >= V0 ? 5 : a >= W0 ? 2 : 1) * Math.pow(10, i) : -Math.pow(10, -i) / (a >= B0 ? 10 : a >= V0 ? 5 : a >= W0 ? 2 : 1);
}
function W8(e6, t, r) {
  var n = Math.abs(t - e6) / Math.max(0, r), i = Math.pow(10, Math.floor(Math.log(n) / Math.LN10)), a = n / i;
  return a >= B0 ? i *= 10 : a >= V0 ? i *= 5 : a >= W0 && (i *= 2), t < e6 ? -i : i;
}
function Y8(e6, t, r) {
  e6 = +e6, t = +t, r = (i = arguments.length) < 2 ? (t = e6, e6 = 0, 1) : i < 3 ? 1 : +r;
  for (var n = -1, i = Math.max(0, Math.ceil((t - e6) / r)) | 0, a = new Array(i); ++n < i; ) a[n] = e6 + n * r;
  return a;
}
function dm(e6, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e6);
      break;
    default:
      this.range(t).domain(e6);
      break;
  }
  return this;
}
var M4 = /* @__PURE__ */ Symbol("implicit");
function Mb() {
  var e6 = new N4(), t = [], r = [], n = M4;
  function i(a) {
    let o = e6.get(a);
    if (o === void 0) {
      if (n !== M4) return n;
      e6.set(a, o = t.push(a) - 1);
    }
    return r[o % r.length];
  }
  return i.domain = function(a) {
    if (!arguments.length) return t.slice();
    t = [], e6 = new N4();
    for (let o of a) e6.has(o) || e6.set(o, t.push(o) - 1);
    return i;
  }, i.range = function(a) {
    return arguments.length ? (r = Array.from(a), i) : r.slice();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return Mb(t, r).unknown(n);
  }, dm.apply(i, arguments), i;
}
function Pb() {
  var e6 = Mb().unknown(void 0), t = e6.domain, r = e6.range, n = 0, i = 1, a, o, l = false, s = 0, u = 0, c = 0.5;
  delete e6.unknown;
  function d() {
    var f = t().length, p = i < n, v = p ? i : n, y = p ? n : i;
    a = (y - v) / Math.max(1, f - s + u * 2), l && (a = Math.floor(a)), v += (y - v - a * (f - s)) * c, o = a * (1 - s), l && (v = Math.round(v), o = Math.round(o));
    var g = Y8(f).map(function(m) {
      return v + a * m;
    });
    return r(p ? g.reverse() : g);
  }
  return e6.domain = function(f) {
    return arguments.length ? (t(f), d()) : t();
  }, e6.range = function(f) {
    return arguments.length ? ([n, i] = f, n = +n, i = +i, d()) : [n, i];
  }, e6.rangeRound = function(f) {
    return [n, i] = f, n = +n, i = +i, l = true, d();
  }, e6.bandwidth = function() {
    return o;
  }, e6.step = function() {
    return a;
  }, e6.round = function(f) {
    return arguments.length ? (l = !!f, d()) : l;
  }, e6.padding = function(f) {
    return arguments.length ? (s = Math.min(1, u = +f), d()) : s;
  }, e6.paddingInner = function(f) {
    return arguments.length ? (s = Math.min(1, f), d()) : s;
  }, e6.paddingOuter = function(f) {
    return arguments.length ? (u = +f, d()) : u;
  }, e6.align = function(f) {
    return arguments.length ? (c = Math.max(0, Math.min(1, f)), d()) : c;
  }, e6.copy = function() {
    return Pb(t(), [n, i]).round(l).paddingInner(s).paddingOuter(u).align(c);
  }, dm.apply(d(), arguments);
}
function vo(e6, t, r) {
  e6.prototype = t.prototype = r, r.constructor = e6;
}
function as(e6, t) {
  var r = Object.create(e6.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function vi() {
}
var ta = 0.7;
var mo = 1 / ta;
var ho = "\\s*([+-]?\\d+)\\s*";
var Zl = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
var Jr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
var q8 = /^#([0-9a-f]{3,8})$/;
var G8 = new RegExp(`^rgb\\(${ho},${ho},${ho}\\)$`);
var K8 = new RegExp(`^rgb\\(${Jr},${Jr},${Jr}\\)$`);
var X8 = new RegExp(`^rgba\\(${ho},${ho},${ho},${Zl}\\)$`);
var Q8 = new RegExp(`^rgba\\(${Jr},${Jr},${Jr},${Zl}\\)$`);
var Z8 = new RegExp(`^hsl\\(${Zl},${Jr},${Jr}\\)$`);
var J8 = new RegExp(`^hsla\\(${Zl},${Jr},${Jr},${Zl}\\)$`);
var P4 = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
vo(vi, Jl, { copy(e6) {
  return Object.assign(new this.constructor(), this, e6);
}, displayable() {
  return this.rgb().displayable();
}, hex: _4, formatHex: _4, formatHex8: eD, formatHsl: tD, formatRgb: A4, toString: A4 });
function _4() {
  return this.rgb().formatHex();
}
function eD() {
  return this.rgb().formatHex8();
}
function tD() {
  return _b(this).formatHsl();
}
function A4() {
  return this.rgb().formatRgb();
}
function Jl(e6) {
  var t, r;
  return e6 = (e6 + "").trim().toLowerCase(), (t = q8.exec(e6)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? T4(t) : r === 3 ? new ct(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Bc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Bc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = G8.exec(e6)) ? new ct(t[1], t[2], t[3], 1) : (t = K8.exec(e6)) ? new ct(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = X8.exec(e6)) ? Bc(t[1], t[2], t[3], t[4]) : (t = Q8.exec(e6)) ? Bc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Z8.exec(e6)) ? z4(t[1], t[2] / 100, t[3] / 100, 1) : (t = J8.exec(e6)) ? z4(t[1], t[2] / 100, t[3] / 100, t[4]) : P4.hasOwnProperty(e6) ? T4(P4[e6]) : e6 === "transparent" ? new ct(NaN, NaN, NaN, 0) : null;
}
function T4(e6) {
  return new ct(e6 >> 16 & 255, e6 >> 8 & 255, e6 & 255, 1);
}
function Bc(e6, t, r, n) {
  return n <= 0 && (e6 = t = r = NaN), new ct(e6, t, r, n);
}
function fm(e6) {
  return e6 instanceof vi || (e6 = Jl(e6)), e6 ? (e6 = e6.rgb(), new ct(e6.r, e6.g, e6.b, e6.opacity)) : new ct();
}
function Jc(e6, t, r, n) {
  return arguments.length === 1 ? fm(e6) : new ct(e6, t, r, n ?? 1);
}
function ct(e6, t, r, n) {
  this.r = +e6, this.g = +t, this.b = +r, this.opacity = +n;
}
vo(ct, Jc, as(vi, { brighter(e6) {
  return e6 = e6 == null ? mo : Math.pow(mo, e6), new ct(this.r * e6, this.g * e6, this.b * e6, this.opacity);
}, darker(e6) {
  return e6 = e6 == null ? ta : Math.pow(ta, e6), new ct(this.r * e6, this.g * e6, this.b * e6, this.opacity);
}, rgb() {
  return this;
}, clamp() {
  return new ct(Zi(this.r), Zi(this.g), Zi(this.b), ed(this.opacity));
}, displayable() {
  return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
}, hex: F4, formatHex: F4, formatHex8: rD, formatRgb: $4, toString: $4 }));
function F4() {
  return `#${Qi(this.r)}${Qi(this.g)}${Qi(this.b)}`;
}
function rD() {
  return `#${Qi(this.r)}${Qi(this.g)}${Qi(this.b)}${Qi((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function $4() {
  let e6 = ed(this.opacity);
  return `${e6 === 1 ? "rgb(" : "rgba("}${Zi(this.r)}, ${Zi(this.g)}, ${Zi(this.b)}${e6 === 1 ? ")" : `, ${e6})`}`;
}
function ed(e6) {
  return isNaN(e6) ? 1 : Math.max(0, Math.min(1, e6));
}
function Zi(e6) {
  return Math.max(0, Math.min(255, Math.round(e6) || 0));
}
function Qi(e6) {
  return e6 = Zi(e6), (e6 < 16 ? "0" : "") + e6.toString(16);
}
function z4(e6, t, r, n) {
  return n <= 0 ? e6 = t = r = NaN : r <= 0 || r >= 1 ? e6 = t = NaN : t <= 0 && (e6 = NaN), new $r(e6, t, r, n);
}
function _b(e6) {
  if (e6 instanceof $r) return new $r(e6.h, e6.s, e6.l, e6.opacity);
  if (e6 instanceof vi || (e6 = Jl(e6)), !e6) return new $r();
  if (e6 instanceof $r) return e6;
  e6 = e6.rgb();
  var t = e6.r / 255, r = e6.g / 255, n = e6.b / 255, i = Math.min(t, r, n), a = Math.max(t, r, n), o = NaN, l = a - i, s = (a + i) / 2;
  return l ? (t === a ? o = (r - n) / l + (r < n) * 6 : r === a ? o = (n - t) / l + 2 : o = (t - r) / l + 4, l /= s < 0.5 ? a + i : 2 - a - i, o *= 60) : l = s > 0 && s < 1 ? 0 : o, new $r(o, l, s, e6.opacity);
}
function Y0(e6, t, r, n) {
  return arguments.length === 1 ? _b(e6) : new $r(e6, t, r, n ?? 1);
}
function $r(e6, t, r, n) {
  this.h = +e6, this.s = +t, this.l = +r, this.opacity = +n;
}
vo($r, Y0, as(vi, { brighter(e6) {
  return e6 = e6 == null ? mo : Math.pow(mo, e6), new $r(this.h, this.s, this.l * e6, this.opacity);
}, darker(e6) {
  return e6 = e6 == null ? ta : Math.pow(ta, e6), new $r(this.h, this.s, this.l * e6, this.opacity);
}, rgb() {
  var e6 = this.h % 360 + (this.h < 0) * 360, t = isNaN(e6) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, i = 2 * r - n;
  return new ct(A0(e6 >= 240 ? e6 - 240 : e6 + 120, i, n), A0(e6, i, n), A0(e6 < 120 ? e6 + 240 : e6 - 120, i, n), this.opacity);
}, clamp() {
  return new $r(O4(this.h), Vc(this.s), Vc(this.l), ed(this.opacity));
}, displayable() {
  return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
}, formatHsl() {
  let e6 = ed(this.opacity);
  return `${e6 === 1 ? "hsl(" : "hsla("}${O4(this.h)}, ${Vc(this.s) * 100}%, ${Vc(this.l) * 100}%${e6 === 1 ? ")" : `, ${e6})`}`;
} }));
function O4(e6) {
  return e6 = (e6 || 0) % 360, e6 < 0 ? e6 + 360 : e6;
}
function Vc(e6) {
  return Math.max(0, Math.min(1, e6 || 0));
}
function A0(e6, t, r) {
  return (e6 < 60 ? t + (r - t) * e6 / 60 : e6 < 180 ? r : e6 < 240 ? t + (r - t) * (240 - e6) / 60 : t) * 255;
}
var Ab = Math.PI / 180;
var Tb = 180 / Math.PI;
var td = 18;
var Fb = 0.96422;
var $b = 1;
var zb = 0.82521;
var Ob = 4 / 29;
var po = 6 / 29;
var Ib = 3 * po * po;
var nD = po * po * po;
function jb(e6) {
  if (e6 instanceof en) return new en(e6.l, e6.a, e6.b, e6.opacity);
  if (e6 instanceof Dn) return Ub(e6);
  e6 instanceof ct || (e6 = fm(e6));
  var t = z0(e6.r), r = z0(e6.g), n = z0(e6.b), i = T0((0.2225045 * t + 0.7168786 * r + 0.0606169 * n) / $b), a, o;
  return t === r && r === n ? a = o = i : (a = T0((0.4360747 * t + 0.3850649 * r + 0.1430804 * n) / Fb), o = T0((0.0139322 * t + 0.0971045 * r + 0.7141733 * n) / zb)), new en(116 * i - 16, 500 * (a - i), 200 * (i - o), e6.opacity);
}
function q0(e6, t, r, n) {
  return arguments.length === 1 ? jb(e6) : new en(e6, t, r, n ?? 1);
}
function en(e6, t, r, n) {
  this.l = +e6, this.a = +t, this.b = +r, this.opacity = +n;
}
vo(en, q0, as(vi, { brighter(e6) {
  return new en(this.l + td * (e6 ?? 1), this.a, this.b, this.opacity);
}, darker(e6) {
  return new en(this.l - td * (e6 ?? 1), this.a, this.b, this.opacity);
}, rgb() {
  var e6 = (this.l + 16) / 116, t = isNaN(this.a) ? e6 : e6 + this.a / 500, r = isNaN(this.b) ? e6 : e6 - this.b / 200;
  return t = Fb * F0(t), e6 = $b * F0(e6), r = zb * F0(r), new ct($0(3.1338561 * t - 1.6168667 * e6 - 0.4906146 * r), $0(-0.9787684 * t + 1.9161415 * e6 + 0.033454 * r), $0(0.0719453 * t - 0.2289914 * e6 + 1.4052427 * r), this.opacity);
} }));
function T0(e6) {
  return e6 > nD ? Math.pow(e6, 1 / 3) : e6 / Ib + Ob;
}
function F0(e6) {
  return e6 > po ? e6 * e6 * e6 : Ib * (e6 - Ob);
}
function $0(e6) {
  return 255 * (e6 <= 31308e-7 ? 12.92 * e6 : 1.055 * Math.pow(e6, 1 / 2.4) - 0.055);
}
function z0(e6) {
  return (e6 /= 255) <= 0.04045 ? e6 / 12.92 : Math.pow((e6 + 0.055) / 1.055, 2.4);
}
function iD(e6) {
  if (e6 instanceof Dn) return new Dn(e6.h, e6.c, e6.l, e6.opacity);
  if (e6 instanceof en || (e6 = jb(e6)), e6.a === 0 && e6.b === 0) return new Dn(NaN, 0 < e6.l && e6.l < 100 ? 0 : NaN, e6.l, e6.opacity);
  var t = Math.atan2(e6.b, e6.a) * Tb;
  return new Dn(t < 0 ? t + 360 : t, Math.sqrt(e6.a * e6.a + e6.b * e6.b), e6.l, e6.opacity);
}
function G0(e6, t, r, n) {
  return arguments.length === 1 ? iD(e6) : new Dn(e6, t, r, n ?? 1);
}
function Dn(e6, t, r, n) {
  this.h = +e6, this.c = +t, this.l = +r, this.opacity = +n;
}
function Ub(e6) {
  if (isNaN(e6.h)) return new en(e6.l, 0, 0, e6.opacity);
  var t = e6.h * Ab;
  return new en(e6.l, Math.cos(t) * e6.c, Math.sin(t) * e6.c, e6.opacity);
}
vo(Dn, G0, as(vi, { brighter(e6) {
  return new Dn(this.h, this.c, this.l + td * (e6 ?? 1), this.opacity);
}, darker(e6) {
  return new Dn(this.h, this.c, this.l - td * (e6 ?? 1), this.opacity);
}, rgb() {
  return Ub(this).rgb();
} }));
var Hb = -0.14861;
var hm = 1.78277;
var pm = -0.29227;
var fd = -0.90649;
var es = 1.97294;
var I4 = es * fd;
var j4 = es * hm;
var U4 = hm * pm - fd * Hb;
function aD(e6) {
  if (e6 instanceof Ji) return new Ji(e6.h, e6.s, e6.l, e6.opacity);
  e6 instanceof ct || (e6 = fm(e6));
  var t = e6.r / 255, r = e6.g / 255, n = e6.b / 255, i = (U4 * n + I4 * t - j4 * r) / (U4 + I4 - j4), a = n - i, o = (es * (r - i) - pm * a) / fd, l = Math.sqrt(o * o + a * a) / (es * i * (1 - i)), s = l ? Math.atan2(o, a) * Tb - 120 : NaN;
  return new Ji(s < 0 ? s + 360 : s, l, i, e6.opacity);
}
function K0(e6, t, r, n) {
  return arguments.length === 1 ? aD(e6) : new Ji(e6, t, r, n ?? 1);
}
function Ji(e6, t, r, n) {
  this.h = +e6, this.s = +t, this.l = +r, this.opacity = +n;
}
vo(Ji, K0, as(vi, { brighter(e6) {
  return e6 = e6 == null ? mo : Math.pow(mo, e6), new Ji(this.h, this.s, this.l * e6, this.opacity);
}, darker(e6) {
  return e6 = e6 == null ? ta : Math.pow(ta, e6), new Ji(this.h, this.s, this.l * e6, this.opacity);
}, rgb() {
  var e6 = isNaN(this.h) ? 0 : (this.h + 120) * Ab, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), n = Math.cos(e6), i = Math.sin(e6);
  return new ct(255 * (t + r * (Hb * n + hm * i)), 255 * (t + r * (pm * n + fd * i)), 255 * (t + r * (es * n)), this.opacity);
} }));
function Bb(e6, t, r, n, i) {
  var a = e6 * e6, o = a * e6;
  return ((1 - 3 * e6 + 3 * a - o) * t + (4 - 6 * a + 3 * o) * r + (1 + 3 * e6 + 3 * a - 3 * o) * n + o * i) / 6;
}
function oD(e6) {
  var t = e6.length - 1;
  return function(r) {
    var n = r <= 0 ? r = 0 : r >= 1 ? (r = 1, t - 1) : Math.floor(r * t), i = e6[n], a = e6[n + 1], o = n > 0 ? e6[n - 1] : 2 * i - a, l = n < t - 1 ? e6[n + 2] : 2 * a - i;
    return Bb((r - n / t) * t, o, i, a, l);
  };
}
function lD(e6) {
  var t = e6.length;
  return function(r) {
    var n = Math.floor(((r %= 1) < 0 ? ++r : r) * t), i = e6[(n + t - 1) % t], a = e6[n % t], o = e6[(n + 1) % t], l = e6[(n + 2) % t];
    return Bb((r - n / t) * t, i, a, o, l);
  };
}
var hd = (e6) => () => e6;
function Vb(e6, t) {
  return function(r) {
    return e6 + r * t;
  };
}
function sD(e6, t, r) {
  return e6 = Math.pow(e6, r), t = Math.pow(t, r) - e6, r = 1 / r, function(n) {
    return Math.pow(e6 + n * t, r);
  };
}
function mm(e6, t) {
  var r = t - e6;
  return r ? Vb(e6, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : hd(isNaN(e6) ? t : e6);
}
function uD(e6) {
  return (e6 = +e6) == 1 ? dt : function(t, r) {
    return r - t ? sD(t, r, e6) : hd(isNaN(t) ? r : t);
  };
}
function dt(e6, t) {
  var r = t - e6;
  return r ? Vb(e6, r) : hd(isNaN(e6) ? t : e6);
}
var X0 = (function e(t) {
  var r = uD(t);
  function n(i, a) {
    var o = r((i = Jc(i)).r, (a = Jc(a)).r), l = r(i.g, a.g), s = r(i.b, a.b), u = dt(i.opacity, a.opacity);
    return function(c) {
      return i.r = o(c), i.g = l(c), i.b = s(c), i.opacity = u(c), i + "";
    };
  }
  return n.gamma = e, n;
})(1);
function Wb(e6) {
  return function(t) {
    var r = t.length, n = new Array(r), i = new Array(r), a = new Array(r), o, l;
    for (o = 0; o < r; ++o) l = Jc(t[o]), n[o] = l.r || 0, i[o] = l.g || 0, a[o] = l.b || 0;
    return n = e6(n), i = e6(i), a = e6(a), l.opacity = 1, function(s) {
      return l.r = n(s), l.g = i(s), l.b = a(s), l + "";
    };
  };
}
var SL = Wb(oD);
var CL = Wb(lD);
function cD(e6, t) {
  t || (t = []);
  var r = e6 ? Math.min(t.length, e6.length) : 0, n = t.slice(), i;
  return function(a) {
    for (i = 0; i < r; ++i) n[i] = e6[i] * (1 - a) + t[i] * a;
    return n;
  };
}
function dD(e6) {
  return ArrayBuffer.isView(e6) && !(e6 instanceof DataView);
}
function fD(e6, t) {
  var r = t ? t.length : 0, n = e6 ? Math.min(r, e6.length) : 0, i = new Array(n), a = new Array(r), o;
  for (o = 0; o < n; ++o) i[o] = gm(e6[o], t[o]);
  for (; o < r; ++o) a[o] = t[o];
  return function(l) {
    for (o = 0; o < n; ++o) a[o] = i[o](l);
    return a;
  };
}
function hD(e6, t) {
  var r = /* @__PURE__ */ new Date();
  return e6 = +e6, t = +t, function(n) {
    return r.setTime(e6 * (1 - n) + t * n), r;
  };
}
function rd(e6, t) {
  return e6 = +e6, t = +t, function(r) {
    return e6 * (1 - r) + t * r;
  };
}
function pD(e6, t) {
  var r = {}, n = {}, i;
  (e6 === null || typeof e6 != "object") && (e6 = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t) i in e6 ? r[i] = gm(e6[i], t[i]) : n[i] = t[i];
  return function(a) {
    for (i in r) n[i] = r[i](a);
    return n;
  };
}
var Q0 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
var O0 = new RegExp(Q0.source, "g");
function mD(e6) {
  return function() {
    return e6;
  };
}
function gD(e6) {
  return function(t) {
    return e6(t) + "";
  };
}
function vD(e6, t) {
  var r = Q0.lastIndex = O0.lastIndex = 0, n, i, a, o = -1, l = [], s = [];
  for (e6 = e6 + "", t = t + ""; (n = Q0.exec(e6)) && (i = O0.exec(t)); ) (a = i.index) > r && (a = t.slice(r, a), l[o] ? l[o] += a : l[++o] = a), (n = n[0]) === (i = i[0]) ? l[o] ? l[o] += i : l[++o] = i : (l[++o] = null, s.push({ i: o, x: rd(n, i) })), r = O0.lastIndex;
  return r < t.length && (a = t.slice(r), l[o] ? l[o] += a : l[++o] = a), l.length < 2 ? s[0] ? gD(s[0].x) : mD(t) : (t = s.length, function(u) {
    for (var c = 0, d; c < t; ++c) l[(d = s[c]).i] = d.x(u);
    return l.join("");
  });
}
function gm(e6, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? hd(t) : (r === "number" ? rd : r === "string" ? (n = Jl(t)) ? (t = n, X0) : vD : t instanceof Jl ? X0 : t instanceof Date ? hD : dD(t) ? cD : Array.isArray(t) ? fD : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? pD : rd)(e6, t);
}
function Yb(e6, t) {
  return e6 = +e6, t = +t, function(r) {
    return Math.round(e6 * (1 - r) + t * r);
  };
}
function qb(e6) {
  return function(t, r) {
    var n = e6((t = Y0(t)).h, (r = Y0(r)).h), i = dt(t.s, r.s), a = dt(t.l, r.l), o = dt(t.opacity, r.opacity);
    return function(l) {
      return t.h = n(l), t.s = i(l), t.l = a(l), t.opacity = o(l), t + "";
    };
  };
}
var yD = qb(mm);
var wD = qb(dt);
function xD(e6, t) {
  var r = dt((e6 = q0(e6)).l, (t = q0(t)).l), n = dt(e6.a, t.a), i = dt(e6.b, t.b), a = dt(e6.opacity, t.opacity);
  return function(o) {
    return e6.l = r(o), e6.a = n(o), e6.b = i(o), e6.opacity = a(o), e6 + "";
  };
}
function Gb(e6) {
  return function(t, r) {
    var n = e6((t = G0(t)).h, (r = G0(r)).h), i = dt(t.c, r.c), a = dt(t.l, r.l), o = dt(t.opacity, r.opacity);
    return function(l) {
      return t.h = n(l), t.c = i(l), t.l = a(l), t.opacity = o(l), t + "";
    };
  };
}
var bD = Gb(mm);
var kD = Gb(dt);
function Kb(e6) {
  return (function t(r) {
    r = +r;
    function n(i, a) {
      var o = e6((i = K0(i)).h, (a = K0(a)).h), l = dt(i.s, a.s), s = dt(i.l, a.l), u = dt(i.opacity, a.opacity);
      return function(c) {
        return i.h = o(c), i.s = l(c), i.l = s(Math.pow(c, r)), i.opacity = u(c), i + "";
      };
    }
    return n.gamma = t, n;
  })(1);
}
var ED = Kb(mm);
var RD = Kb(dt);
function SD(e6) {
  return function() {
    return e6;
  };
}
function CD(e6) {
  return +e6;
}
var H4 = [0, 1];
function co(e6) {
  return e6;
}
function Z0(e6, t) {
  return (t -= e6 = +e6) ? function(r) {
    return (r - e6) / t;
  } : SD(isNaN(t) ? NaN : 0.5);
}
function DD(e6, t) {
  var r;
  return e6 > t && (r = e6, e6 = t, t = r), function(n) {
    return Math.max(e6, Math.min(t, n));
  };
}
function ND(e6, t, r) {
  var n = e6[0], i = e6[1], a = t[0], o = t[1];
  return i < n ? (n = Z0(i, n), a = r(o, a)) : (n = Z0(n, i), a = r(a, o)), function(l) {
    return a(n(l));
  };
}
function LD(e6, t, r) {
  var n = Math.min(e6.length, t.length) - 1, i = new Array(n), a = new Array(n), o = -1;
  for (e6[n] < e6[0] && (e6 = e6.slice().reverse(), t = t.slice().reverse()); ++o < n; ) i[o] = Z0(e6[o], e6[o + 1]), a[o] = r(t[o], t[o + 1]);
  return function(l) {
    var s = j8(e6, l, 1, n) - 1;
    return a[s](i[s](l));
  };
}
function MD(e6, t) {
  return t.domain(e6.domain()).range(e6.range()).interpolate(e6.interpolate()).clamp(e6.clamp()).unknown(e6.unknown());
}
function PD() {
  var e6 = H4, t = H4, r = gm, n, i, a, o = co, l, s, u;
  function c() {
    var f = Math.min(e6.length, t.length);
    return o !== co && (o = DD(e6[0], e6[f - 1])), l = f > 2 ? LD : ND, s = u = null, d;
  }
  function d(f) {
    return f == null || isNaN(f = +f) ? a : (s || (s = l(e6.map(n), t, r)))(n(o(f)));
  }
  return d.invert = function(f) {
    return o(i((u || (u = l(t, e6.map(n), rd)))(f)));
  }, d.domain = function(f) {
    return arguments.length ? (e6 = Array.from(f, CD), c()) : e6.slice();
  }, d.range = function(f) {
    return arguments.length ? (t = Array.from(f), c()) : t.slice();
  }, d.rangeRound = function(f) {
    return t = Array.from(f), r = Yb, c();
  }, d.clamp = function(f) {
    return arguments.length ? (o = f ? true : co, c()) : o !== co;
  }, d.interpolate = function(f) {
    return arguments.length ? (r = f, c()) : r;
  }, d.unknown = function(f) {
    return arguments.length ? (a = f, d) : a;
  }, function(f, p) {
    return n = f, i = p, c();
  };
}
function _D() {
  return PD()(co, co);
}
function AD(e6) {
  return Math.abs(e6 = Math.round(e6)) >= 1e21 ? e6.toLocaleString("en").replace(/,/g, "") : e6.toString(10);
}
function nd(e6, t) {
  if ((r = (e6 = t ? e6.toExponential(t - 1) : e6.toExponential()).indexOf("e")) < 0) return null;
  var r, n = e6.slice(0, r);
  return [n.length > 1 ? n[0] + n.slice(2) : n, +e6.slice(r + 1)];
}
function go(e6) {
  return e6 = nd(Math.abs(e6)), e6 ? e6[1] : NaN;
}
function TD(e6, t) {
  return function(r, n) {
    for (var i = r.length, a = [], o = 0, l = e6[0], s = 0; i > 0 && l > 0 && (s + l + 1 > n && (l = Math.max(1, n - s)), a.push(r.substring(i -= l, i + l)), !((s += l + 1) > n)); ) l = e6[o = (o + 1) % e6.length];
    return a.reverse().join(t);
  };
}
function FD(e6) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e6[+r];
    });
  };
}
var $D = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function id(e6) {
  if (!(t = $D.exec(e6))) throw new Error("invalid format: " + e6);
  var t;
  return new vm({ fill: t[1], align: t[2], sign: t[3], symbol: t[4], zero: t[5], width: t[6], comma: t[7], precision: t[8] && t[8].slice(1), trim: t[9], type: t[10] });
}
id.prototype = vm.prototype;
function vm(e6) {
  this.fill = e6.fill === void 0 ? " " : e6.fill + "", this.align = e6.align === void 0 ? ">" : e6.align + "", this.sign = e6.sign === void 0 ? "-" : e6.sign + "", this.symbol = e6.symbol === void 0 ? "" : e6.symbol + "", this.zero = !!e6.zero, this.width = e6.width === void 0 ? void 0 : +e6.width, this.comma = !!e6.comma, this.precision = e6.precision === void 0 ? void 0 : +e6.precision, this.trim = !!e6.trim, this.type = e6.type === void 0 ? "" : e6.type + "";
}
vm.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function zD(e6) {
  e: for (var t = e6.length, r = 1, n = -1, i; r < t; ++r) switch (e6[r]) {
    case ".":
      n = i = r;
      break;
    case "0":
      n === 0 && (n = r), i = r;
      break;
    default:
      if (!+e6[r]) break e;
      n > 0 && (n = 0);
      break;
  }
  return n > 0 ? e6.slice(0, n) + e6.slice(i + 1) : e6;
}
var Xb;
function OD(e6, t) {
  var r = nd(e6, t);
  if (!r) return e6 + "";
  var n = r[0], i = r[1], a = i - (Xb = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = n.length;
  return a === o ? n : a > o ? n + new Array(a - o + 1).join("0") : a > 0 ? n.slice(0, a) + "." + n.slice(a) : "0." + new Array(1 - a).join("0") + nd(e6, Math.max(0, t + a - 1))[0];
}
function B4(e6, t) {
  var r = nd(e6, t);
  if (!r) return e6 + "";
  var n = r[0], i = r[1];
  return i < 0 ? "0." + new Array(-i).join("0") + n : n.length > i + 1 ? n.slice(0, i + 1) + "." + n.slice(i + 1) : n + new Array(i - n.length + 2).join("0");
}
var V4 = { "%": (e6, t) => (e6 * 100).toFixed(t), b: (e6) => Math.round(e6).toString(2), c: (e6) => e6 + "", d: AD, e: (e6, t) => e6.toExponential(t), f: (e6, t) => e6.toFixed(t), g: (e6, t) => e6.toPrecision(t), o: (e6) => Math.round(e6).toString(8), p: (e6, t) => B4(e6 * 100, t), r: B4, s: OD, X: (e6) => Math.round(e6).toString(16).toUpperCase(), x: (e6) => Math.round(e6).toString(16) };
function W4(e6) {
  return e6;
}
var Y4 = Array.prototype.map;
var q4 = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function ID(e6) {
  var t = e6.grouping === void 0 || e6.thousands === void 0 ? W4 : TD(Y4.call(e6.grouping, Number), e6.thousands + ""), r = e6.currency === void 0 ? "" : e6.currency[0] + "", n = e6.currency === void 0 ? "" : e6.currency[1] + "", i = e6.decimal === void 0 ? "." : e6.decimal + "", a = e6.numerals === void 0 ? W4 : FD(Y4.call(e6.numerals, String)), o = e6.percent === void 0 ? "%" : e6.percent + "", l = e6.minus === void 0 ? "\u2212" : e6.minus + "", s = e6.nan === void 0 ? "NaN" : e6.nan + "";
  function u(d) {
    d = id(d);
    var f = d.fill, p = d.align, v = d.sign, y = d.symbol, g = d.zero, m = d.width, h = d.comma, w = d.precision, b = d.trim, k = d.type;
    k === "n" ? (h = true, k = "g") : V4[k] || (w === void 0 && (w = 12), b = true, k = "g"), (g || f === "0" && p === "=") && (g = true, f = "0", p = "=");
    var L = y === "$" ? r : y === "#" && /[boxX]/.test(k) ? "0" + k.toLowerCase() : "", D = y === "$" ? n : /[%p]/.test(k) ? o : "", x = V4[k], S = /[defgprs%]/.test(k);
    w = w === void 0 ? 6 : /[gprs]/.test(k) ? Math.max(1, Math.min(21, w)) : Math.max(0, Math.min(20, w));
    function N(A) {
      var P = L, _ = D, I, re, Q;
      if (k === "c") _ = x(A) + _, A = "";
      else {
        A = +A;
        var oe = A < 0 || 1 / A < 0;
        if (A = isNaN(A) ? s : x(Math.abs(A), w), b && (A = zD(A)), oe && +A == 0 && v !== "+" && (oe = false), P = (oe ? v === "(" ? v : l : v === "-" || v === "(" ? "" : v) + P, _ = (k === "s" ? q4[8 + Xb / 3] : "") + _ + (oe && v === "(" ? ")" : ""), S) {
          for (I = -1, re = A.length; ++I < re; ) if (Q = A.charCodeAt(I), 48 > Q || Q > 57) {
            _ = (Q === 46 ? i + A.slice(I + 1) : A.slice(I)) + _, A = A.slice(0, I);
            break;
          }
        }
      }
      h && !g && (A = t(A, 1 / 0));
      var _e = P.length + A.length + _.length, le = _e < m ? new Array(m - _e + 1).join(f) : "";
      switch (h && g && (A = t(le + A, le.length ? m - _.length : 1 / 0), le = ""), p) {
        case "<":
          A = P + A + _ + le;
          break;
        case "=":
          A = P + le + A + _;
          break;
        case "^":
          A = le.slice(0, _e = le.length >> 1) + P + A + _ + le.slice(_e);
          break;
        default:
          A = le + P + A + _;
          break;
      }
      return a(A);
    }
    return N.toString = function() {
      return d + "";
    }, N;
  }
  function c(d, f) {
    var p = u((d = id(d), d.type = "f", d)), v = Math.max(-8, Math.min(8, Math.floor(go(f) / 3))) * 3, y = Math.pow(10, -v), g = q4[8 + v / 3];
    return function(m) {
      return p(y * m) + g;
    };
  }
  return { format: u, formatPrefix: c };
}
var Wc;
var Qb;
var Zb;
jD({ thousands: ",", grouping: [3], currency: ["$", ""] });
function jD(e6) {
  return Wc = ID(e6), Qb = Wc.format, Zb = Wc.formatPrefix, Wc;
}
function UD(e6) {
  return Math.max(0, -go(Math.abs(e6)));
}
function HD(e6, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(go(t) / 3))) * 3 - go(Math.abs(e6)));
}
function BD(e6, t) {
  return e6 = Math.abs(e6), t = Math.abs(t) - e6, Math.max(0, go(t) - go(e6)) + 1;
}
function VD(e6, t, r, n) {
  var i = W8(e6, t, r), a;
  switch (n = id(n ?? ",f"), n.type) {
    case "s": {
      var o = Math.max(Math.abs(e6), Math.abs(t));
      return n.precision == null && !isNaN(a = HD(i, o)) && (n.precision = a), Zb(n, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(a = BD(i, Math.max(Math.abs(e6), Math.abs(t)))) && (n.precision = a - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(a = UD(i)) && (n.precision = a - (n.type === "%") * 2);
      break;
    }
  }
  return Qb(n);
}
function WD(e6) {
  var t = e6.domain;
  return e6.ticks = function(r) {
    var n = t();
    return V8(n[0], n[n.length - 1], r ?? 10);
  }, e6.tickFormat = function(r, n) {
    var i = t();
    return VD(i[0], i[i.length - 1], r ?? 10, n);
  }, e6.nice = function(r) {
    r == null && (r = 10);
    var n = t(), i = 0, a = n.length - 1, o = n[i], l = n[a], s, u, c = 10;
    for (l < o && (u = o, o = l, l = u, u = i, i = a, a = u); c-- > 0; ) {
      if (u = Lb(o, l, r), u === s) return n[i] = o, n[a] = l, t(n);
      if (u > 0) o = Math.floor(o / u) * u, l = Math.ceil(l / u) * u;
      else if (u < 0) o = Math.ceil(o * u) / u, l = Math.floor(l * u) / u;
      else break;
      s = u;
    }
    return e6;
  }, e6;
}
function Jb() {
  var e6 = _D();
  return e6.copy = function() {
    return MD(e6, Jb());
  }, dm.apply(e6, arguments), WD(e6);
}
var I0 = /* @__PURE__ */ new Date();
var j0 = /* @__PURE__ */ new Date();
function vt(e6, t, r, n) {
  function i(a) {
    return e6(a = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+a)), a;
  }
  return i.floor = (a) => (e6(a = /* @__PURE__ */ new Date(+a)), a), i.ceil = (a) => (e6(a = new Date(a - 1)), t(a, 1), e6(a), a), i.round = (a) => {
    let o = i(a), l = i.ceil(a);
    return a - o < l - a ? o : l;
  }, i.offset = (a, o) => (t(a = /* @__PURE__ */ new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, l) => {
    let s = [];
    if (a = i.ceil(a), l = l == null ? 1 : Math.floor(l), !(a < o) || !(l > 0)) return s;
    let u;
    do
      s.push(u = /* @__PURE__ */ new Date(+a)), t(a, l), e6(a);
    while (u < a && a < o);
    return s;
  }, i.filter = (a) => vt((o) => {
    if (o >= o) for (; e6(o), !a(o); ) o.setTime(o - 1);
  }, (o, l) => {
    if (o >= o) if (l < 0) for (; ++l <= 0; ) for (; t(o, -1), !a(o); ) ;
    else for (; --l >= 0; ) for (; t(o, 1), !a(o); ) ;
  }), r && (i.count = (a, o) => (I0.setTime(+a), j0.setTime(+o), e6(I0), e6(j0), Math.floor(r(I0, j0))), i.every = (a) => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(n ? (o) => n(o) % a === 0 : (o) => i.count(0, o) % a === 0) : i)), i;
}
var ym = vt((e6) => {
  e6.setTime(e6 - e6.getMilliseconds());
}, (e6, t) => {
  e6.setTime(+e6 + t * 1e3);
}, (e6, t) => (t - e6) / 1e3, (e6) => e6.getUTCSeconds());
var DL = ym.range;
var e5 = vt((e6) => {
  e6.setTime(e6 - e6.getMilliseconds() - e6.getSeconds() * 1e3);
}, (e6, t) => {
  e6.setTime(+e6 + t * 6e4);
}, (e6, t) => (t - e6) / 6e4, (e6) => e6.getMinutes());
var NL = e5.range;
var t5 = vt((e6) => {
  e6.setUTCSeconds(0, 0);
}, (e6, t) => {
  e6.setTime(+e6 + t * 6e4);
}, (e6, t) => (t - e6) / 6e4, (e6) => e6.getUTCMinutes());
var LL = t5.range;
var r5 = vt((e6) => {
  e6.setTime(e6 - e6.getMilliseconds() - e6.getSeconds() * 1e3 - e6.getMinutes() * 6e4);
}, (e6, t) => {
  e6.setTime(+e6 + t * 36e5);
}, (e6, t) => (t - e6) / 36e5, (e6) => e6.getHours());
var ML = r5.range;
var n5 = vt((e6) => {
  e6.setUTCMinutes(0, 0, 0);
}, (e6, t) => {
  e6.setTime(+e6 + t * 36e5);
}, (e6, t) => (t - e6) / 36e5, (e6) => e6.getUTCHours());
var PL = n5.range;
var i5 = vt((e6) => e6.setHours(0, 0, 0, 0), (e6, t) => e6.setDate(e6.getDate() + t), (e6, t) => (t - e6 - (t.getTimezoneOffset() - e6.getTimezoneOffset()) * 6e4) / 864e5, (e6) => e6.getDate() - 1);
var _L = i5.range;
var a5 = vt((e6) => {
  e6.setUTCHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setUTCDate(e6.getUTCDate() + t);
}, (e6, t) => (t - e6) / 864e5, (e6) => e6.getUTCDate() - 1);
var AL = a5.range;
var YD = vt((e6) => {
  e6.setUTCHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setUTCDate(e6.getUTCDate() + t);
}, (e6, t) => (t - e6) / 864e5, (e6) => Math.floor(e6 / 864e5));
var TL = YD.range;
function na(e6) {
  return vt((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e6) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * 6e4) / 6048e5);
}
var o5 = na(0);
var qD = na(1);
var GD = na(2);
var KD = na(3);
var XD = na(4);
var QD = na(5);
var ZD = na(6);
var FL = o5.range;
var $L = qD.range;
var zL = GD.range;
var OL = KD.range;
var IL = XD.range;
var jL = QD.range;
var UL = ZD.range;
function ia(e6) {
  return vt((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e6) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / 6048e5);
}
var l5 = ia(0);
var JD = ia(1);
var e7 = ia(2);
var t7 = ia(3);
var r7 = ia(4);
var n7 = ia(5);
var i7 = ia(6);
var HL = l5.range;
var BL = JD.range;
var VL = e7.range;
var WL = t7.range;
var YL = r7.range;
var qL = n7.range;
var GL = i7.range;
var s5 = vt((e6) => {
  e6.setDate(1), e6.setHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setMonth(e6.getMonth() + t);
}, (e6, t) => t.getMonth() - e6.getMonth() + (t.getFullYear() - e6.getFullYear()) * 12, (e6) => e6.getMonth());
var KL = s5.range;
var u5 = vt((e6) => {
  e6.setUTCDate(1), e6.setUTCHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setUTCMonth(e6.getUTCMonth() + t);
}, (e6, t) => t.getUTCMonth() - e6.getUTCMonth() + (t.getUTCFullYear() - e6.getUTCFullYear()) * 12, (e6) => e6.getUTCMonth());
var XL = u5.range;
var wm = vt((e6) => {
  e6.setMonth(0, 1), e6.setHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setFullYear(e6.getFullYear() + t);
}, (e6, t) => t.getFullYear() - e6.getFullYear(), (e6) => e6.getFullYear());
wm.every = (e6) => !isFinite(e6 = Math.floor(e6)) || !(e6 > 0) ? null : vt((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e6) * e6), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e6);
});
var QL = wm.range;
var xm = vt((e6) => {
  e6.setUTCMonth(0, 1), e6.setUTCHours(0, 0, 0, 0);
}, (e6, t) => {
  e6.setUTCFullYear(e6.getUTCFullYear() + t);
}, (e6, t) => t.getUTCFullYear() - e6.getUTCFullYear(), (e6) => e6.getUTCFullYear());
xm.every = (e6) => !isFinite(e6 = Math.floor(e6)) || !(e6 > 0) ? null : vt((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e6) * e6), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e6);
});
var ZL = xm.range;
function a7(e6, t) {
  t.domain && ("nice" in e6 || "quantiles" in e6 || "padding" in e6, e6.domain(t.domain));
}
function o7(e6, t) {
  t.range && ("padding" in e6, e6.range(t.range));
}
function l7(e6, t) {
  "align" in e6 && "align" in t && typeof t.align < "u" && e6.align(t.align);
}
function s7(e6, t) {
  "base" in e6 && "base" in t && typeof t.base < "u" && e6.base(t.base);
}
function u7(e6, t) {
  "clamp" in e6 && "clamp" in t && typeof t.clamp < "u" && e6.clamp(t.clamp);
}
function c7(e6, t) {
  "constant" in e6 && "constant" in t && typeof t.constant < "u" && e6.constant(t.constant);
}
function d7(e6, t) {
  "exponent" in e6 && "exponent" in t && typeof t.exponent < "u" && e6.exponent(t.exponent);
}
var G4 = { lab: xD, hcl: bD, "hcl-long": kD, hsl: yD, "hsl-long": wD, cubehelix: ED, "cubehelix-long": RD, rgb: X0 };
function f7(e6) {
  switch (e6) {
    case "lab":
    case "hcl":
    case "hcl-long":
    case "hsl":
    case "hsl-long":
    case "cubehelix":
    case "cubehelix-long":
    case "rgb":
      return G4[e6];
    default:
  }
  var t = e6.type, r = e6.gamma, n = G4[t];
  return typeof r > "u" ? n : n.gamma(r);
}
function h7(e6, t) {
  if ("interpolate" in t && "interpolate" in e6 && typeof t.interpolate < "u") {
    var r = f7(t.interpolate);
    e6.interpolate(r);
  }
}
var p7 = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
var m7 = "%Y-%m-%d %H:%M";
function g7(e6) {
  var t = e6.tickFormat(1, m7)(p7);
  return t === "2020-02-02 03:04";
}
var K4 = { day: i5, hour: r5, minute: e5, month: s5, second: ym, week: o5, year: wm };
var X4 = { day: a5, hour: n5, minute: t5, month: u5, second: ym, week: l5, year: xm };
function v7(e6, t) {
  if ("nice" in t && typeof t.nice < "u" && "nice" in e6) {
    var r = t.nice;
    if (typeof r == "boolean") r && e6.nice();
    else if (typeof r == "number") e6.nice(r);
    else {
      var n = e6, i = g7(n);
      if (typeof r == "string") n.nice(i ? X4[r] : K4[r]);
      else {
        var a = r.interval, o = r.step, l = (i ? X4[a] : K4[a]).every(o);
        l != null && n.nice(l);
      }
    }
  }
}
function y7(e6, t) {
  "padding" in e6 && "padding" in t && typeof t.padding < "u" && e6.padding(t.padding), "paddingInner" in e6 && "paddingInner" in t && typeof t.paddingInner < "u" && e6.paddingInner(t.paddingInner), "paddingOuter" in e6 && "paddingOuter" in t && typeof t.paddingOuter < "u" && e6.paddingOuter(t.paddingOuter);
}
function w7(e6, t) {
  if (t.reverse) {
    var r = e6.range().slice().reverse();
    "padding" in e6, e6.range(r);
  }
}
function x7(e6, t) {
  "round" in t && typeof t.round < "u" && (t.round && "interpolate" in t && typeof t.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", t) : "round" in e6 ? e6.round(t.round) : "interpolate" in e6 && t.round && e6.interpolate(Yb));
}
function b7(e6, t) {
  "unknown" in e6 && "unknown" in t && typeof t.unknown < "u" && e6.unknown(t.unknown);
}
function k7(e6, t) {
  if ("zero" in t && t.zero === true) {
    var r = e6.domain(), n = r[0], i = r[1], a = i < n, o = a ? [i, n] : [n, i], l = o[0], s = o[1], u = [Math.min(0, l), Math.max(0, s)];
    e6.domain(a ? u.reverse() : u);
  }
}
var E7 = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
var R7 = { domain: a7, nice: v7, zero: k7, interpolate: h7, round: x7, align: l7, base: s7, clamp: u7, constant: c7, exponent: d7, padding: y7, range: o7, reverse: w7, unknown: b7 };
function c5() {
  for (var e6 = arguments.length, t = new Array(e6), r = 0; r < e6; r++) t[r] = arguments[r];
  var n = new Set(t), i = E7.filter(function(a) {
    return n.has(a);
  });
  return function(a, o) {
    return typeof o < "u" && i.forEach(function(l) {
      R7[l](a, o);
    }), a;
  };
}
var S7 = c5("domain", "range", "reverse", "align", "padding", "round");
function C7(e6) {
  return S7(Pb(), e6);
}
var D7 = c5("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
function ad(e6) {
  return D7(Jb(), e6);
}
var J0 = Math.PI;
var em = 2 * J0;
var Xi = 1e-6;
var N7 = em - Xi;
function tm() {
  this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
}
function d5() {
  return new tm();
}
tm.prototype = d5.prototype = { constructor: tm, moveTo: function(e6, t) {
  this._ += "M" + (this._x0 = this._x1 = +e6) + "," + (this._y0 = this._y1 = +t);
}, closePath: function() {
  this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
}, lineTo: function(e6, t) {
  this._ += "L" + (this._x1 = +e6) + "," + (this._y1 = +t);
}, quadraticCurveTo: function(e6, t, r, n) {
  this._ += "Q" + +e6 + "," + +t + "," + (this._x1 = +r) + "," + (this._y1 = +n);
}, bezierCurveTo: function(e6, t, r, n, i, a) {
  this._ += "C" + +e6 + "," + +t + "," + +r + "," + +n + "," + (this._x1 = +i) + "," + (this._y1 = +a);
}, arcTo: function(e6, t, r, n, i) {
  e6 = +e6, t = +t, r = +r, n = +n, i = +i;
  var a = this._x1, o = this._y1, l = r - e6, s = n - t, u = a - e6, c = o - t, d = u * u + c * c;
  if (i < 0) throw new Error("negative radius: " + i);
  if (this._x1 === null) this._ += "M" + (this._x1 = e6) + "," + (this._y1 = t);
  else if (d > Xi) if (!(Math.abs(c * l - s * u) > Xi) || !i) this._ += "L" + (this._x1 = e6) + "," + (this._y1 = t);
  else {
    var f = r - a, p = n - o, v = l * l + s * s, y = f * f + p * p, g = Math.sqrt(v), m = Math.sqrt(d), h = i * Math.tan((J0 - Math.acos((v + d - y) / (2 * g * m))) / 2), w = h / m, b = h / g;
    Math.abs(w - 1) > Xi && (this._ += "L" + (e6 + w * u) + "," + (t + w * c)), this._ += "A" + i + "," + i + ",0,0," + +(c * f > u * p) + "," + (this._x1 = e6 + b * l) + "," + (this._y1 = t + b * s);
  }
}, arc: function(e6, t, r, n, i, a) {
  e6 = +e6, t = +t, r = +r, a = !!a;
  var o = r * Math.cos(n), l = r * Math.sin(n), s = e6 + o, u = t + l, c = 1 ^ a, d = a ? n - i : i - n;
  if (r < 0) throw new Error("negative radius: " + r);
  this._x1 === null ? this._ += "M" + s + "," + u : (Math.abs(this._x1 - s) > Xi || Math.abs(this._y1 - u) > Xi) && (this._ += "L" + s + "," + u), r && (d < 0 && (d = d % em + em), d > N7 ? this._ += "A" + r + "," + r + ",0,1," + c + "," + (e6 - o) + "," + (t - l) + "A" + r + "," + r + ",0,1," + c + "," + (this._x1 = s) + "," + (this._y1 = u) : d > Xi && (this._ += "A" + r + "," + r + ",0," + +(d >= J0) + "," + c + "," + (this._x1 = e6 + r * Math.cos(i)) + "," + (this._y1 = t + r * Math.sin(i))));
}, rect: function(e6, t, r, n) {
  this._ += "M" + (this._x0 = this._x1 = +e6) + "," + (this._y0 = this._y1 = +t) + "h" + +r + "v" + +n + "h" + -r + "Z";
}, toString: function() {
  return this._;
} };
var L7 = d5;
function Yc(e6) {
  return function() {
    return e6;
  };
}
function f5(e6) {
  this._context = e6;
}
f5.prototype = { areaStart: function() {
  this._line = 0;
}, areaEnd: function() {
  this._line = NaN;
}, lineStart: function() {
  this._point = 0;
}, lineEnd: function() {
  (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
}, point: function(e6, t) {
  switch (e6 = +e6, t = +t, this._point) {
    case 0:
      this._point = 1, this._line ? this._context.lineTo(e6, t) : this._context.moveTo(e6, t);
      break;
    case 1:
      this._point = 2;
    default:
      this._context.lineTo(e6, t);
      break;
  }
} };
function M7(e6) {
  return new f5(e6);
}
function P7(e6) {
  return e6[0];
}
function _7(e6) {
  return e6[1];
}
function A7() {
  var e6 = P7, t = _7, r = Yc(true), n = null, i = M7, a = null;
  function o(l) {
    var s, u = l.length, c, d = false, f;
    for (n == null && (a = i(f = L7())), s = 0; s <= u; ++s) !(s < u && r(c = l[s], s, l)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e6(c, s, l), +t(c, s, l));
    if (f) return a = null, f + "" || null;
  }
  return o.x = function(l) {
    return arguments.length ? (e6 = typeof l == "function" ? l : Yc(+l), o) : e6;
  }, o.y = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : Yc(+l), o) : t;
  }, o.defined = function(l) {
    return arguments.length ? (r = typeof l == "function" ? l : Yc(!!l), o) : r;
  }, o.curve = function(l) {
    return arguments.length ? (i = l, n != null && (a = i(n)), o) : i;
  }, o.context = function(l) {
    return arguments.length ? (l == null ? n = a = null : a = i(n = l), o) : n;
  }, o;
}
function Q4(e6, t) {
  e6(t);
}
function T7(e6) {
  var t = e6 === void 0 ? {} : e6, r = t.x, n = t.y, i = t.defined, a = t.curve, o = A7();
  return r && Q4(o.x, r), n && Q4(o.y, n), i && o.defined(i), a && o.curve(a), o;
}
var F7 = xb(bb());
var $7 = ["children", "data", "x", "y", "fill", "className", "curve", "innerRef", "defined"];
function rm() {
  return rm = Object.assign ? Object.assign.bind() : function(e6) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e6[n] = r[n]);
    }
    return e6;
  }, rm.apply(this, arguments);
}
function z7(e6, t) {
  if (e6 == null) return {};
  var r = {}, n = Object.keys(e6), i, a;
  for (a = 0; a < n.length; a++) i = n[a], !(t.indexOf(i) >= 0) && (r[i] = e6[i]);
  return r;
}
function O7(e6) {
  var t = e6.children, r = e6.data, n = r === void 0 ? [] : r, i = e6.x, a = e6.y, o = e6.fill, l = o === void 0 ? "transparent" : o, s = e6.className, u = e6.curve, c = e6.innerRef, d = e6.defined, f = d === void 0 ? function() {
    return true;
  } : d, p = z7(e6, $7), v = T7({ x: i, y: a, defined: f, curve: u });
  return t ? Qc.default.createElement(Qc.default.Fragment, null, t({ path: v })) : Qc.default.createElement("path", rm({ ref: c, className: (0, F7.default)("visx-linepath", s), d: v(n) || "", fill: l, strokeLinecap: "round" }, p));
}
var I7 = xb(bb());
var j7 = ["className", "innerRef"];
function nm() {
  return nm = Object.assign ? Object.assign.bind() : function(e6) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e6[n] = r[n]);
    }
    return e6;
  }, nm.apply(this, arguments);
}
function U7(e6, t) {
  if (e6 == null) return {};
  var r = {}, n = Object.keys(e6), i, a;
  for (a = 0; a < n.length; a++) i = n[a], !(t.indexOf(i) >= 0) && (r[i] = e6[i]);
  return r;
}
function Z4(e6) {
  var t = e6.className, r = e6.innerRef, n = U7(e6, j7);
  return h5.default.createElement("rect", nm({ ref: r, className: (0, I7.default)("visx-bar", t) }, n));
}
var pd = (0, os.createContext)(null);
function We(e6) {
  let t = (0, os.useContext)(pd);
  return t === null ? {} : od(t, { mark: e6 });
}
function p5() {
  return (0, os.useContext)(pd) === null ? {} : { "data-live-mark-text": "" };
}
function od(e6, t = {}) {
  return t.mark ? { "data-live-id": e6, "data-live-mark": t.mark } : { "data-live-id": e6 };
}
var Ln = (e6, t = {}) => (0, R.jsx)("path", { d: e6, vectorEffect: "non-scaling-stroke", ...t });
var bm = (e6) => (0, R.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: e6 });
var H7 = bm(Ln("M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75", { strokeLinecap: "round" }));
var km = bm(Ln("M15.0002 20L8.4144 13.4142C7.63335 12.6332 7.63335 11.3669 8.4144 10.5858L15.0002 4", { strokeLinecap: "round", strokeLinejoin: "round" }));
var Em = bm(Ln("M9 4L15.5858 10.5858C16.3668 11.3668 16.3668 12.6331 15.5858 13.4142L9 20", { strokeLinecap: "round", strokeLinejoin: "round" }));
var m5 = { photo: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), (0, R.jsx)("circle", { cx: "9", cy: "9", r: "2" }), (0, R.jsx)("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] }), food: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }), (0, R.jsx)("path", { d: "M7 2v20" }), (0, R.jsx)("path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" })] }), poultry: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }), (0, R.jsx)("path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" })] }), meat: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" }), (0, R.jsx)("path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }), (0, R.jsx)("circle", { cx: "12.5", cy: "8.5", r: "2.5" })] }), fish: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }), (0, R.jsx)("path", { d: "M18 12v.5" }), (0, R.jsx)("path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }), (0, R.jsx)("path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }), (0, R.jsx)("path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }), (0, R.jsx)("path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" })] }), salad: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M7 21h10" }), (0, R.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, R.jsx)("path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }), (0, R.jsx)("path", { d: "m13 12 4-4" }), (0, R.jsx)("path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" })] }), bowl: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, R.jsx)("path", { d: "M7 21h10" }), (0, R.jsx)("path", { d: "M19.5 12 22 6" }), (0, R.jsx)("path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }), (0, R.jsx)("path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }), (0, R.jsx)("path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" })] }), bread: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" }), (0, R.jsx)("path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" }), (0, R.jsx)("path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" }), (0, R.jsx)("path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" }), (0, R.jsx)("path", { d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" })] }), pizza: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m12 14-1 1" }), (0, R.jsx)("path", { d: "m13.75 18.25-1.25 1.42" }), (0, R.jsx)("path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }), (0, R.jsx)("path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }), (0, R.jsx)("path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" })] }), sandwich: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }), (0, R.jsx)("path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }), (0, R.jsx)("path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }), (0, R.jsx)("path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }), (0, R.jsx)("rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" })] }), dessert: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16 13H3" }), (0, R.jsx)("path", { d: "M16 17H3" }), (0, R.jsx)("path", { d: "m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" }), (0, R.jsx)("circle", { cx: "9", cy: "7", r: "2" })] }), fruit: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }), (0, R.jsx)("path", { d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" })] }), vegetable: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }), (0, R.jsx)("path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }), (0, R.jsx)("path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" })] }), drink: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }), (0, R.jsx)("path", { d: "M5 8h14" }), (0, R.jsx)("path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }), (0, R.jsx)("path", { d: "m12 8 1-6h2" })] }), coffee: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 2v2" }), (0, R.jsx)("path", { d: "M14 2v2" }), (0, R.jsx)("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }), (0, R.jsx)("path", { d: "M6 2v2" })] }), wine: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M8 22h8" }), (0, R.jsx)("path", { d: "M7 10h10" }), (0, R.jsx)("path", { d: "M12 15v7" }), (0, R.jsx)("path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" })] }), cocktail: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M8 22h8" }), (0, R.jsx)("path", { d: "M12 11v11" }), (0, R.jsx)("path", { d: "m19 3-7 8-7-8Z" })] }), place: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }), (0, R.jsx)("circle", { cx: "12", cy: "10", r: "3" })] }), hotel: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }), (0, R.jsx)("path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }), (0, R.jsx)("path", { d: "M12 4v6" }), (0, R.jsx)("path", { d: "M2 18h20" })] }), home: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), (0, R.jsx)("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] }), building: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 12h4" }), (0, R.jsx)("path", { d: "M10 8h4" }), (0, R.jsx)("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }), (0, R.jsx)("path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }), (0, R.jsx)("path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" })] }), flight: (0, R.jsx)(R.Fragment, { children: (0, R.jsx)("path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }) }), car: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }), (0, R.jsx)("circle", { cx: "7", cy: "17", r: "2" }), (0, R.jsx)("path", { d: "M9 17h6" }), (0, R.jsx)("circle", { cx: "17", cy: "17", r: "2" })] }), nature: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }), (0, R.jsx)("path", { d: "M7 16v6" }), (0, R.jsx)("path", { d: "M13 19v3" }), (0, R.jsx)("path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" })] }), product: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16 10a4 4 0 0 1-8 0" }), (0, R.jsx)("path", { d: "M3.103 6.034h17.794" }), (0, R.jsx)("path", { d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" })] }), clothing: (0, R.jsx)(R.Fragment, { children: (0, R.jsx)("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }) }), device: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }), (0, R.jsx)("path", { d: "M12 18h.01" })] }), furniture: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }), (0, R.jsx)("path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }), (0, R.jsx)("path", { d: "M4 18v2" }), (0, R.jsx)("path", { d: "M20 18v2" }), (0, R.jsx)("path", { d: "M12 4v9" })] }), gift: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 7v14" }), (0, R.jsx)("path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }), (0, R.jsx)("path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }), (0, R.jsx)("rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" })] }), book: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 7v14" }), (0, R.jsx)("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] }), person: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("circle", { cx: "12", cy: "8", r: "5" }), (0, R.jsx)("path", { d: "M20 21a8 8 0 0 0-16 0" })] }), pet: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("circle", { cx: "11", cy: "4", r: "2" }), (0, R.jsx)("circle", { cx: "18", cy: "8", r: "2" }), (0, R.jsx)("circle", { cx: "20", cy: "16", r: "2" }), (0, R.jsx)("path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" })] }), music: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M9 18V5l12-2v13" }), (0, R.jsx)("circle", { cx: "6", cy: "18", r: "3" }), (0, R.jsx)("circle", { cx: "18", cy: "16", r: "3" })] }), event: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }), (0, R.jsx)("path", { d: "M13 5v2" }), (0, R.jsx)("path", { d: "M13 17v2" }), (0, R.jsx)("path", { d: "M13 11v2" })] }) };
var B7 = Object.keys(m5);
function V7(e6 = "photo") {
  let t = md.Children.toArray(m5[B7.includes(e6) ? e6 : "photo"].props.children);
  return (0, R.jsx)("svg", { className: "file-placeholder-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { "--file-strokes": t.length }, children: t.map((r, n) => (0, md.cloneElement)(r, { pathLength: 1, style: { "--file-stroke": n } })) });
}
var aa = (e6) => function({ size: t = 16, className: r }) {
  return (0, R.jsx)("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: r, "aria-hidden": "true", children: e6 });
};
var Rm = aa(Ln("M18.25 15.25V5.75M18.25 5.75H8.75M18.25 5.75L6 18", { strokeLinecap: "round", strokeLinejoin: "round" }));
var g5 = aa(Ln("M4.75 12.7768L10 19.25L19.25 4.75", { strokeLinecap: "round" }));
var W7 = aa(Ln("M15.25 8.75V4C15.25 3.30964 14.6904 2.75 14 2.75H4C3.30964 2.75 2.75 3.30964 2.75 4V14C2.75 14.6904 3.30964 15.25 4 15.25H8.75M10 8.75H20C20.6904 8.75 21.25 9.30964 21.25 10V20C21.25 20.6904 20.6904 21.25 20 21.25H10C9.30964 21.25 8.75 20.6904 8.75 20V10C8.75 9.30964 9.30964 8.75 10 8.75Z", { strokeLinecap: "round", strokeLinejoin: "round" }));
var Y7 = aa((0, R.jsxs)(R.Fragment, { children: [Ln("M12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12", { strokeOpacity: 0.3 }), Ln("M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25", { strokeLinecap: "round" })] }));
var v5 = aa(Ln("M12 5.25V12M12 12V18.75M12 12H5.25M12 12H18.75", { strokeLinecap: "round" }));
var q7 = aa((0, R.jsx)(R.Fragment, { children: [3.75, 12, 20.25].map((e6) => (0, R.jsx)("circle", { cx: e6, cy: "12", r: "1", fill: "currentColor", vectorEffect: "non-scaling-stroke" }, e6)) }));
var G7 = aa((0, R.jsx)("path", { d: "M13.3602 1.8549C12.8126 0.715033 11.1861 0.715035 10.6384 1.8549L8.26986 6.78487C8.26986 6.78487 8.26707 6.78867 8.26265 6.78925L2.81303 7.50272C1.55724 7.66713 1.04518 9.21568 1.97288 10.0903L5.95701 13.8466C5.9588 13.8483 5.95864 13.8502 5.95864 13.8502L4.95808 19.2169C4.72462 20.4691 6.04988 21.4152 7.15912 20.8172L11.9937 18.2111C11.9971 18.2093 12.0015 18.2093 12.0049 18.2111L16.8395 20.8172C17.9488 21.4152 19.274 20.4691 19.0406 19.2169L18.04 13.8502C18.04 13.8502 18.0398 13.8483 18.0416 13.8466L22.0258 10.0903C22.9535 9.21568 22.4414 7.66713 21.1856 7.50272L15.736 6.78925C15.7316 6.78867 15.7288 6.78487 15.7288 6.78487L13.3602 1.8549Z", fill: "currentColor", stroke: "none" }));
function Mn({ variant: e6 = "secondary", compact: t = false, pill: r = false, selected: n, unavailable: i = false, states: a, state: o, className: l, children: s, ...u }) {
  let c = ["file-button", t && "is-compact", r && "is-pill", i && "is-unavailable", l].filter(Boolean).join(" "), d = a && o !== void 0 ? { states: a, state: o } : null, f = d?.states[d.state];
  return (0, ge.jsx)("button", { type: "button", ...u, className: c, "data-variant": e6, "data-state": d?.state, "aria-pressed": n, disabled: i || u.disabled || f?.variant === "disabled", children: d ? (0, ge.jsx)(t9, { ...d }) : s });
}
function gd({ label: e6, className: t, ...r }) {
  let n = he();
  return (0, ge.jsx)(Mn, { variant: "ghost", ...r, className: ["file-close", t].filter(Boolean).join(" "), "aria-label": e6 ?? n.close, children: H7 });
}
var K7 = 2e3;
var X7 = 1500;
function Q7(e6, t) {
  let r = document.createElement("textarea");
  r.value = e6, r.setAttribute("readonly", ""), r.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;font-size:16px";
  let n = document.activeElement;
  (t.closest("dialog") ?? document.body).append(r), r.focus({ preventScroll: true }), r.select(), r.setSelectionRange(0, r.value.length);
  let i = document.activeElement === r && r.selectionStart === 0 && r.selectionEnd === r.value.length, a;
  try {
    a = i && document.execCommand("copy");
  } catch {
    a = false;
  }
  return r.remove(), n?.focus({ preventScroll: true }), a ? Promise.resolve() : Promise.race([Promise.resolve().then(() => navigator.clipboard.writeText(e6)), new Promise((o, l) => setTimeout(l, X7))]);
}
function Z7({ text: e6, label: t, variant: r = "secondary", compact: n = true }) {
  let i = he(), [a, o] = (0, _t.useState)("idle");
  (0, _t.useEffect)(() => {
    if (a === "idle") return;
    let s = setTimeout(() => o("idle"), K7);
    return () => clearTimeout(s);
  }, [a]);
  let l = { idle: { icon: (0, ge.jsx)(W7, { size: 16 }), label: t ?? i.copy }, copied: { icon: (0, ge.jsx)(g5, { size: 16 }), label: i.copied }, failed: { label: i.copyFailed } };
  return (0, ge.jsxs)(ge.Fragment, { children: [(0, ge.jsx)(Mn, { variant: r, compact: n, states: l, state: a, onClick: (s) => {
    Q7(e6, s.currentTarget).then(() => o("copied"), () => o("failed"));
  } }), (0, ge.jsx)("span", { className: "file-visually-hidden", role: "status", children: a === "idle" ? "" : l[a].label })] });
}
var J7 = 320;
var e9 = typeof window > "u" ? _t.useEffect : _t.useLayoutEffect;
function J4({ state: e6, className: t, hidden: r = false, faceRef: n }) {
  return (0, ge.jsxs)("span", { ref: n, className: t, "aria-hidden": r || void 0, children: [e6.icon, (0, ge.jsx)("span", { className: "file-button-label", children: e6.label }), e6.shortLabel && (0, ge.jsx)("span", { className: "file-button-label is-short", children: e6.shortLabel })] });
}
function t9({ states: e6, state: t }) {
  let r = (0, _t.useRef)(null), n = (0, _t.useRef)(null), i = (0, _t.useRef)(null), [a, o] = (0, _t.useState)(null);
  return e9(() => {
    let l = n.current.offsetWidth, s = i.current;
    if (i.current = { state: t, width: l }, !s || s.state === t) return;
    let u = r.current;
    u.style.width = `${s.width}px`, u.offsetWidth, u.style.width = `${l}px`, o(s.state);
    let c = setTimeout(() => {
      u.style.width = "", o(null);
    }, J7);
    return () => clearTimeout(c);
  }, [t]), (0, ge.jsxs)("span", { ref: r, className: "file-button-slot", children: [a !== null && (0, ge.jsx)(J4, { state: e6[a], className: "file-button-face is-leaving", hidden: true }, `leaving-${a}`), (0, ge.jsx)(J4, { state: e6[t], className: a !== null ? "file-button-face is-entering" : "file-button-face", faceRef: n }, t)] });
}
function y5({ href: e6, variant: t = "secondary", compact: r = false, pill: n = false, children: i }) {
  let a = Cm(e6), o = We(), l = ["file-button", r && "is-compact", n && "is-pill"].filter(Boolean).join(" ");
  if (!a) return (0, ge.jsx)("span", { ...o, className: l, "data-variant": t, children: i });
  let s = /^(?:https?:|mailto:|tel:|\/\/)/i.test(a);
  return (0, ge.jsxs)("a", { ...o, className: l, "data-variant": t, href: a, target: s ? "_blank" : void 0, rel: "noopener noreferrer", children: [(0, ge.jsx)("span", { children: i }), s && (0, ge.jsx)(Rm, { size: 16 })] });
}
function r9({ label: e6, options: t, value: r, onChange: n }) {
  let i = _t.default.useId();
  return (0, ge.jsxs)("div", { className: "file-control", role: "group", "aria-labelledby": i, children: [(0, ge.jsx)("span", { id: i, className: "file-control-label", children: e6 }), (0, ge.jsx)("div", { className: "file-choice-row", children: t.map((a) => (0, ge.jsx)(Mn, { compact: true, selected: a.value === r, unavailable: a.unavailable, onClick: () => n(a.value), children: a.label }, a.value)) })] });
}
function n9({ label: e6, value: t, onChange: r, ...n }) {
  let i = _t.default.useId();
  return (0, ge.jsxs)("div", { className: "file-control", children: [(0, ge.jsx)("label", { htmlFor: i, className: "file-control-label", children: e6 }), (0, ge.jsx)("input", { id: i, className: "file-field", type: "text", value: t, onChange: (a) => r(a.target.value), ...n })] });
}
function i9({ label: e6, min: t, max: r, step: n = 1, value: i, onChange: a, describe: o }) {
  let l = _t.default.useId(), s = `${((i - t) / (r - t || 1) * 100).toFixed(1)}%`;
  return (0, ge.jsxs)("div", { className: "file-control", children: [(0, ge.jsxs)("div", { className: "file-control-head", children: [(0, ge.jsx)("label", { htmlFor: l, className: "file-control-label", children: e6 }), (0, ge.jsx)("span", { children: o(i) })] }), (0, ge.jsx)("input", { id: l, className: "file-slider", type: "range", min: t, max: r, step: n, value: i, onChange: (u) => a(Number(u.target.value)), style: { "--file-slider-fill": s } })] });
}
function Sm(e6, t) {
  return (0, vd.useEffect)(() => {
    if (!t) return;
    let r = e6.current, n = r.ownerDocument.activeElement, i = !n.matches(":focus-visible"), a = [];
    for (let o = r.parentElement; o; o = o.parentElement) {
      let l = r.ownerDocument.defaultView.getComputedStyle(o);
      o !== r.ownerDocument.scrollingElement && !["auto", "scroll"].includes(l.overflowY) || (a.push({ element: o, overflow: o.style.getPropertyValue("overflow-y"), priority: o.style.getPropertyPriority("overflow-y"), gutter: o.style.getPropertyValue("scrollbar-gutter"), gutterPriority: o.style.getPropertyPriority("scrollbar-gutter") }), (o === r.ownerDocument.documentElement ? r.ownerDocument.defaultView.innerWidth - o.clientWidth : o.offsetWidth - o.clientWidth - parseFloat(l.borderLeftWidth) - parseFloat(l.borderRightWidth)) > 0 && !l.scrollbarGutter.includes("stable") && o.style.setProperty("scrollbar-gutter", "stable", "important"), o.style.setProperty("overflow-y", "hidden", "important"));
    }
    return r.showModal(), r.focus({ preventScroll: true }), () => {
      r.close();
      for (let { element: o, overflow: l, priority: s, gutter: u, gutterPriority: c } of a) o.style.setProperty("overflow-y", l, s), o.style.setProperty("scrollbar-gutter", u, c);
      n.isConnected && (i && (n.setAttribute("data-quiet-focus", ""), n.addEventListener("blur", () => n.removeAttribute("data-quiet-focus"), { once: true })), n.focus({ preventScroll: true }));
    };
  }, [e6, t]), (0, vd.useCallback)((r) => {
    let n = e6.current;
    n.hasAttribute("data-leaving") || (n.setAttribute("data-leaving", ""), Promise.allSettled(n.getAnimations().map((i) => i.finished)).then(r));
  }, [e6]);
}
var Kl = { scale: 1, x: 0, y: 0 };
var w5 = (e6) => Math.min(4, Math.max(1, e6));
var eb = (e6, t) => Math.min(t, Math.max(-t, e6));
var tb = (e6, t) => Math.hypot(e6.x - t.x, e6.y - t.y);
var rb = (e6, t) => ({ x: (e6.x + t.x) / 2, y: (e6.y + t.y) / 2 });
function a9(e6, t, r) {
  let n = w5(t.scale), i = n === 1 ? Kl : { scale: n, x: eb(t.x, e6.offsetWidth * (n - 1) / 2), y: eb(t.y, e6.offsetHeight * (n - 1) / 2) };
  return e6.style.transition = r ? "transform 200ms ease-out" : "none", e6.style.transform = `translate(${i.x}px, ${i.y}px) scale(${i.scale})`, i;
}
function U0(e6, t, r, n) {
  let i = e6.parentElement.getBoundingClientRect(), a = { x: i.left + e6.offsetLeft + e6.offsetWidth / 2, y: i.top + e6.offsetTop + e6.offsetHeight / 2 }, o = w5(t), l = o / n.scale;
  return { scale: o, x: n.x + (r.x - a.x - n.x) * (1 - l), y: n.y + (r.y - a.y - n.y) * (1 - l) };
}
function ls({ photos: e6, start: t, title: r, detail: n, onClose: i }) {
  let a = he(), o = (0, Mt.useRef)(null), l = (0, Mt.useRef)(null), s = (0, Mt.useRef)(Kl), u = (0, Mt.useRef)(/* @__PURE__ */ new Map()), c = (0, Mt.useRef)(null), d = (0, Mt.useRef)(null), [f, p] = (0, Mt.useState)(t), [v, y] = (0, Mt.useState)(false), g = Sm(o, true), m = () => g(i), h = (0, Mt.useCallback)((S, N) => {
    s.current = a9(l.current, S, N), y(s.current.scale > 1);
  }, []);
  (0, Mt.useEffect)(() => {
    let S = o.current, N = (A) => {
      A.preventDefault(), A.ctrlKey ? h(U0(l.current, s.current.scale * Math.exp(-A.deltaY * 0.01), { x: A.clientX, y: A.clientY }, s.current), false) : s.current.scale > 1 && h({ ...s.current, x: s.current.x - A.deltaX, y: s.current.y - A.deltaY }, false);
    };
    return S.addEventListener("wheel", N, { passive: false }), () => S.removeEventListener("wheel", N);
  }, [h]), (0, Mt.useEffect)(() => {
    let S = o.current, N = S.ownerDocument.activeElement;
    v && N !== S && S.contains(N) && S.focus({ preventScroll: true });
  }, [v]), (0, Mt.useEffect)(() => {
    let S = o.current, N = S.ownerDocument.activeElement;
    (!N || !S.contains(N) || N.matches(":disabled")) && S.focus({ preventScroll: true });
  }, [f]);
  let w = (S) => {
    let N = Math.min(e6.length - 1, Math.max(0, f + S));
    N !== f && (s.current = Kl, y(false), p(N));
  }, b = (S) => {
    let N = S.target;
    if (N.closest("button")) return;
    let A = N.closest(".file-viewer-stage") ? d.current : "outside";
    d.current = null, !(A === null || A === "handled") && (s.current.scale > 1 ? h(Kl, true) : A === "outside" && m());
  }, k = (S) => {
    if (S.target.closest("button")) return;
    S.preventDefault(), d.current = null;
    try {
      S.currentTarget.setPointerCapture(S.pointerId);
    } catch {
    }
    u.current.set(S.pointerId, { x: S.clientX, y: S.clientY });
    let [N, A] = [...u.current.values()];
    u.current.size === 1 ? c.current = { type: s.current.scale > 1 ? "pan" : "swipe", start: N, origin: s.current, time: Date.now(), onPhoto: S.target === l.current } : u.current.size === 2 && (c.current = { type: "pinch", distance: tb(N, A), middle: rb(N, A), origin: s.current });
  }, L = (S) => {
    let N = c.current;
    if (!N || !u.current.has(S.pointerId)) return;
    u.current.set(S.pointerId, { x: S.clientX, y: S.clientY });
    let [A, P] = [...u.current.values()];
    if (N.type === "pinch" && P) {
      let _ = rb(A, P);
      h(U0(l.current, N.origin.scale * tb(A, P) / N.distance, _, { scale: N.origin.scale, x: N.origin.x + _.x - N.middle.x, y: N.origin.y + _.y - N.middle.y }), false);
    } else N.type === "pan" && h({ scale: s.current.scale, x: N.origin.x + S.clientX - N.start.x, y: N.origin.y + S.clientY - N.start.y }, false);
  }, D = (S) => {
    if (!u.current.delete(S.pointerId)) return;
    let N = c.current, [A] = [...u.current.values()];
    if (A) {
      N?.type === "pinch" && (c.current = { type: "pan", start: A, origin: s.current, time: Date.now(), onPhoto: true, afterPinch: true });
      return;
    }
    if (c.current = null, !N) return;
    if (N.type === "pinch" || N.afterPinch) {
      s.current.scale < 1.05 && h(Kl, true);
      return;
    }
    let P = { x: S.clientX - N.start.x, y: S.clientY - N.start.y }, _ = Date.now();
    if (Math.hypot(P.x, P.y) < 10 && _ - N.time < 300) {
      N.onPhoto && s.current.scale === 1 ? (d.current = "handled", h(U0(l.current, 4, { x: S.clientX, y: S.clientY }, s.current), true)) : d.current = N.onPhoto ? "photo" : "outside";
      return;
    }
    N.type === "swipe" && Math.abs(P.x) > 40 && Math.abs(P.x) > Math.abs(P.y) && w(P.x < 0 ? 1 : -1);
  }, x = e6[f];
  return (0, ir.jsxs)("dialog", { ref: o, className: "file-viewer", "data-zoomed": v || void 0, "aria-label": a.photosOf(r), tabIndex: -1, onClick: b, onCancel: (S) => {
    S.preventDefault(), S.stopPropagation(), m();
  }, onKeyDown: (S) => {
    S.key === "Escape" ? (S.preventDefault(), S.stopPropagation(), m()) : (S.key === "ArrowRight" || S.key === "ArrowLeft") && (S.preventDefault(), w(S.key === "ArrowRight" ? 1 : -1));
  }, children: [(0, ir.jsx)("div", { className: "file-viewer-bar", children: (0, ir.jsx)(gd, { className: "file-viewer-button", onClick: m }) }), (0, ir.jsx)("div", { className: "file-viewer-stage", onPointerDown: k, onPointerMove: L, onPointerUp: D, onPointerCancel: D, onDragStart: (S) => S.preventDefault(), children: (0, ir.jsx)("img", { ref: l, src: x.src, alt: x.alt, draggable: false }, x.src) }), (0, ir.jsxs)("div", { className: "file-viewer-footer", children: [e6.length > 1 && (0, ir.jsxs)("div", { className: "file-viewer-steps", children: [(0, ir.jsx)(Mn, { variant: "ghost", className: "file-viewer-button", "aria-label": a.previousPhoto, disabled: f === 0, onClick: () => w(-1), children: km }), (0, ir.jsx)("span", { className: "file-viewer-count", "aria-live": "polite", children: a.photoCount(f + 1, e6.length) }), (0, ir.jsx)(Mn, { variant: "ghost", className: "file-viewer-button", "aria-label": a.nextPhoto, disabled: f === e6.length - 1, onClick: () => w(1), children: Em })] }), (0, ir.jsxs)("span", { className: "file-viewer-title", children: [r, n && ` \xB7 ${n}`] })] })] });
}
var ts = ["pointerdown", "wheel", "touchstart"];
function x5({ atStart: e6, atEnd: t, onPrevious: r, onNext: n }) {
  let i = he();
  return (0, mi.jsxs)("div", { className: "file-strip-arrows", children: [(0, mi.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": i.previousPhoto, disabled: e6, onClick: r, children: km }), (0, mi.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": i.nextPhoto, disabled: t, onClick: n, children: Em })] });
}
function o9(e6) {
  let [t, r] = (0, oa.useState)(null), n = (0, oa.useRef)(null);
  (0, oa.useEffect)(() => {
    let a = e6.current, o = a.ownerDocument.defaultView, l = () => {
      n.current = null;
    }, s = () => {
      n.current !== null && Math.abs(a.scrollLeft - n.current) < 2 && l();
      let u = a.scrollWidth - a.clientWidth;
      r(u < 2 ? null : { atStart: a.scrollLeft < 2, atEnd: a.scrollLeft > u - 2 });
    };
    s(), a.addEventListener("scroll", s, { passive: true });
    for (let u of ts) a.addEventListener(u, l, { passive: true });
    return a.addEventListener("load", s, true), o.addEventListener("resize", s), () => {
      a.removeEventListener("scroll", s);
      for (let u of ts) a.removeEventListener(u, l);
      a.removeEventListener("load", s, true), o.removeEventListener("resize", s);
    };
  }, [e6]);
  let i = (a) => {
    let o = e6.current, l = [...o.children], s = l.map((f) => f.offsetLeft - l[0].offsetLeft), u = n.current ?? o.scrollLeft, c = a > 0 ? s.find((f) => f > u + 2) : [...s].reverse().find((f) => f < u - 2), d = Math.min(o.scrollWidth - o.clientWidth, Math.max(0, c ?? (a > 0 ? o.scrollWidth : 0)));
    n.current = d, o.scrollTo({ left: d, behavior: "smooth" });
  };
  return t && { ...t, onPrevious: () => i(-1), onNext: () => i(1) };
}
function b5({ bleed: e6, className: t, children: r, ...n }) {
  let i = (0, oa.useRef)(null), a = o9(i);
  return (0, mi.jsxs)("div", { className: "file-strip", "data-bleed": e6 || void 0, children: [(0, mi.jsx)("div", { ref: i, ...n, className: [t, e6 && "file-bleed"].filter(Boolean).join(" "), children: r }), a && (0, mi.jsx)(x5, { ...a })] });
}
function yd() {
  let e6 = (0, im.useRef)(null), t = (0, im.useRef)(false), r = (n) => {
    e6.current?.pointerId === n.pointerId && (e6.current = null, delete n.currentTarget.dataset.dragging, n.currentTarget.hasPointerCapture(n.pointerId) && n.currentTarget.releasePointerCapture(n.pointerId));
  };
  return { "data-drag-scroll": "", onPointerEnter: (n) => {
    n.currentTarget.toggleAttribute("data-can-drag", n.pointerType === "mouse" && n.currentTarget.scrollWidth > n.currentTarget.clientWidth);
  }, onPointerDown: (n) => {
    t.current = false, !(n.pointerType !== "mouse" || n.button !== 0 || n.currentTarget.scrollWidth <= n.currentTarget.clientWidth) && n.target.closest("[data-drag-scroll], dialog") === n.currentTarget && (e6.current = { pointerId: n.pointerId, startX: n.clientX, scrollLeft: n.currentTarget.scrollLeft, active: false });
  }, onPointerMove: (n) => {
    let i = e6.current;
    if (!i || i.pointerId !== n.pointerId) return;
    let a = n.clientX - i.startX;
    !i.active && Math.abs(a) < 5 || (i.active || (i.active = true, t.current = true, n.currentTarget.dataset.dragging = "", n.currentTarget.setPointerCapture(n.pointerId)), n.preventDefault(), n.currentTarget.scrollLeft = i.scrollLeft - a);
  }, onPointerUp: r, onPointerCancel: r, onLostPointerCapture: r, onPointerLeave: () => {
    e6.current?.active || (e6.current = null);
  }, onDragStart: (n) => n.preventDefault(), onClickCapture: (n) => {
    !t.current || n.detail === 0 || (t.current = false, n.preventDefault(), n.stopPropagation());
  } };
}
function kr(e6) {
  return { objectFit: e6.fit, objectPosition: e6.position, backgroundColor: e6.background };
}
function k5({ icon: e6 }) {
  return (0, H.jsx)("span", { className: "file-placeholder", "aria-hidden": "true", children: V7(e6) });
}
function l9({ children: e6, className: t }) {
  return (0, H.jsx)("div", { className: t ? `file-ground ${t}` : "file-ground", children: e6 });
}
function s9({ children: e6, width: t = "fluid", className: r, ...n }) {
  return (0, H.jsx)(cd.Provider, { value: lm(n.lang), children: (0, H.jsx)("main", { dir: Eb(n.lang), ...n, className: r ? `file-card ${r}` : "file-card", "data-width": t, children: e6 }) });
}
var u9 = ["https:", "http:", "mailto:", "tel:"];
function Cm(e6) {
  if (/^[#./]/.test(e6)) return e6;
  try {
    return u9.includes(new URL(e6).protocol) ? e6 : void 0;
  } catch {
    return;
  }
}
function E5({ title: e6, fact: t, factKnown: r = false, intro: n }) {
  return (0, H.jsxs)("header", { ...We(), className: "file-header", children: [(0, H.jsx)("h1", { className: "file-title", children: e6 }), t && (0, H.jsx)("p", { className: r ? "file-fact is-known" : "file-fact", children: t }), n && (0, H.jsx)("p", { className: "file-intro", children: n })] });
}
function R5({ label: e6, heading: t = false, children: r }) {
  let n = yi.default.useId();
  return (0, H.jsxs)("section", { ...We("loop"), className: "file-group", "aria-labelledby": n, children: [typeof t == "string" ? (0, H.jsxs)("hgroup", { className: "file-group-head", children: [(0, H.jsx)("p", { className: "file-group-label", children: e6 }), (0, H.jsx)("h2", { id: n, className: "file-group-heading", children: t })] }) : (0, H.jsx)("h2", { id: n, className: t ? "file-group-heading" : "file-group-label", children: e6 }), r] });
}
var S5 = (0, yi.createContext)(false);
function C5({ numbered: e6 = false, children: t }) {
  let r = We();
  return e6 ? (0, H.jsx)(S5.Provider, { value: true, children: (0, H.jsx)("ol", { ...r, className: "file-rows is-numbered", children: t }) }) : (0, H.jsx)("div", { ...r, className: "file-rows", children: t });
}
function D5({ number: e6, thumbnail: t, name: r, detail: n, value: i, valueKnown: a = false, checked: o }) {
  let l = (0, yi.useContext)(S5);
  return (0, H.jsxs)(l ? "li" : "div", { ...We("stroke"), className: "file-row", style: l && e6 !== void 0 ? { counterSet: `file-row ${e6}` } : void 0, children: [e6 !== void 0 ? (0, H.jsx)("span", { className: "file-row-slot is-number", children: e6 }) : l && (0, H.jsx)("span", { className: "file-row-slot is-number is-counted" }), o !== void 0 && (0, H.jsx)("span", { className: "file-row-check", role: "checkbox", "aria-checked": o, "aria-readonly": "true", "aria-label": r }), t && (0, H.jsxs)("span", { className: "file-row-slot", children: [(0, H.jsx)(k5, { icon: t.icon }), t.src && (0, H.jsx)("img", { src: t.src, alt: t.alt, style: kr(t), loading: "lazy" })] }), (0, H.jsxs)("div", { className: "file-row-body", children: [(0, H.jsxs)("div", { className: "file-row-main", children: [(0, H.jsx)("span", { ...p5(), className: "file-strong", children: r }), n && (0, H.jsx)("span", { className: "file-row-detail", children: n })] }), i && (0, H.jsx)("bdi", { className: a ? "file-row-value file-known" : "file-row-value", children: i })] })] });
}
function wd({ items: e6 }) {
  return (0, H.jsx)("dl", { ...We(), className: "file-facts", children: e6.map((t) => (0, H.jsxs)("div", { children: [(0, H.jsx)("dt", { children: t.label }), (0, H.jsx)("dd", { children: (0, H.jsx)("bdi", { children: t.value }) })] }, t.label)) });
}
function N5({ children: e6 }) {
  return (0, H.jsx)("div", { ...We(), className: "file-text", children: e6 });
}
function L5({ children: e6, sub: t }) {
  return (0, H.jsxs)("div", { ...We("stroke"), className: "file-heading", children: [(0, H.jsx)("span", { ...p5(), className: "file-strong", children: e6 }), t && (0, H.jsx)("span", { className: "file-secondary", children: t })] });
}
function M5({ children: e6 }) {
  return (0, H.jsx)("p", { ...We("stroke"), className: "file-p", children: e6 });
}
function P5({ items: e6 }) {
  return (0, H.jsx)("ul", { ...We(), className: "file-bullets", children: e6.map((t, r) => (0, H.jsx)("li", { children: t }, r)) });
}
function _5({ children: e6 }) {
  return (0, H.jsx)("p", { ...We("stroke"), className: "file-key file-bar", children: e6 });
}
function A5({ src: e6, alt: t, caption: r, fit: n = "contain", width: i, height: a }) {
  let o = n === "contain" && i && a ? { width: `min(${i}px, 100%, var(--file-photo-max-height) * ${i / a})` } : void 0;
  return (0, H.jsxs)("figure", { ...We("loop"), className: "file-figure", "data-fit": n, children: [(0, H.jsx)("img", { src: e6, alt: t, width: i, height: a, style: o, loading: "lazy" }), (0, H.jsx)("figcaption", { children: r })] });
}
function T5({ children: e6 }) {
  return (0, H.jsx)("p", { ...We("stroke"), className: "file-caption", children: e6 });
}
function F5() {
  return (0, H.jsx)("hr", { ...We(), className: "file-rule" });
}
function Dm({ href: e6, children: t }) {
  let r = Cm(e6);
  return r ? (0, H.jsx)("a", { className: "file-link", href: r, target: /^(?:https?:|mailto:|tel:|\/\/)/i.test(r) ? "_blank" : void 0, rel: "noopener noreferrer", children: t }) : (0, H.jsx)("span", { className: "file-link", children: t });
}
function $5({ title: e6, children: t, tone: r = "note" }) {
  return (0, H.jsxs)("aside", { ...We(), className: "file-callout file-bar", "data-tone": r, children: [(0, H.jsx)("span", { className: "file-strong", children: e6 }), (0, H.jsx)("span", { children: t })] });
}
function z5({ items: e6 }) {
  return (0, H.jsx)("ol", { ...We(), className: "file-steps", children: e6.map((t, r) => (0, H.jsxs)("li", { children: [(0, H.jsx)("span", { className: "file-step-n", children: r + 1 }), (0, H.jsx)("span", { children: t })] }, r)) });
}
function O5({ caption: e6, options: t, rows: r }) {
  let n = he(), i = We("loop"), a = (o, l) => ({ order: o * (r.length + 1) + l });
  return (0, H.jsx)("div", { ...i, className: "file-table-scroll", role: "region", "aria-label": e6, tabIndex: 0, children: (0, H.jsxs)("table", { className: "file-table is-options is-stacking", style: { "--file-table-columns": t.length + 1 }, children: [(0, H.jsx)("caption", { className: "file-visually-hidden", children: e6 }), (0, H.jsx)("thead", { children: (0, H.jsxs)("tr", { children: [(0, H.jsx)("th", { scope: "col", className: "file-table-corner", children: (0, H.jsx)("span", { className: "file-visually-hidden", children: n.attribute }) }), t.map((o, l) => (0, H.jsxs)("th", { scope: "col", style: a(l, 0), children: [(0, H.jsx)("span", { className: "file-strong", children: o.name }), (0, H.jsx)("span", { className: "file-secondary", children: o.number })] }, o.number))] }) }), (0, H.jsx)("tbody", { children: r.map((o, l) => (0, H.jsxs)("tr", { children: [(0, H.jsx)("th", { scope: "row", children: o.label }), o.values.map((s, u) => (0, H.jsxs)("td", { className: o.best === u ? "is-best" : void 0, style: a(u, l + 1), children: [(0, H.jsx)("span", { className: "file-cell-label", children: o.label }), (0, H.jsx)("bdi", { children: s })] }, u))] }, o.label)) })] }) });
}
function Nm({ items: e6, label: t, title: r = t, layout: n = "grid", bleed: i = n === "strip" && e6.length > 1 }) {
  let a = he(), o = yd(), l = We(), [s, u] = (0, yi.useState)(null), c = e6.map((f, p) => (0, H.jsx)("button", { type: "button", className: "file-photo-zoom", "aria-label": a.fullScreen(f.alt), onClick: () => u(p), children: (0, H.jsx)("img", { src: f.src, alt: f.alt, style: kr(f), loading: "lazy" }) }, f.src)), d = e6.length === 1 ? " is-single" : "";
  return (0, H.jsxs)(H.Fragment, { children: [n === "strip" && e6.length > 1 ? (0, H.jsx)(b5, { ...o, ...l, bleed: i, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: c }) : (0, H.jsx)("div", { ...n === "strip" ? o : {}, ...l, className: `file-photos${d}${n === "strip" && i ? " file-bleed" : ""}`, "data-layout": n, role: "region", "aria-label": t, children: c }), s !== null && (0, H.jsx)(ls, { photos: e6, start: s, title: r, onClose: () => u(null) })] });
}
function I5({ children: e6 }) {
  return (0, H.jsx)("footer", { ...We(), className: "file-closing", children: e6 });
}
function j5({ caption: e6, columns: t, rows: r, sort: n, onSort: i, empty: a }) {
  let o = he();
  return (0, ce.jsx)("div", { className: "file-table-scroll", role: "region", "aria-label": e6, tabIndex: 0, children: (0, ce.jsxs)("table", { className: "file-table file-data-table", children: [(0, ce.jsx)("caption", { children: e6 }), (0, ce.jsx)("thead", { children: (0, ce.jsx)("tr", { children: t.map((l) => (0, ce.jsx)("th", { scope: "col", "data-numeric": l.numeric || void 0, "aria-sort": l.sortable ? n?.key === l.key ? n.direction : "none" : void 0, children: l.sortable && i ? (0, ce.jsxs)("button", { type: "button", onClick: () => i(l.key), children: [l.label, n?.key === l.key && (0, ce.jsxs)("span", { "aria-hidden": "true", children: [" ", n.direction === "ascending" ? "\u2191" : "\u2193"] })] }) : l.label }, l.key)) }) }), (0, ce.jsxs)("tbody", { children: [r.map((l) => (0, ce.jsx)("tr", { children: t.map((s, u) => u === 0 ? (0, ce.jsx)("th", { scope: "row", children: l.cells[s.key] }, s.key) : (0, ce.jsx)("td", { "data-numeric": s.numeric || void 0, children: l.cells[s.key] }, s.key)) }, l.id)), r.length === 0 && (0, ce.jsx)("tr", { children: (0, ce.jsx)("td", { colSpan: t.length, children: a ?? o.noMatches }) })] })] }) });
}
var c9 = (0, ce.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, ce.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
function d9({ caption: e6, items: t, rows: r, selected: n, onSelect: i, onOpen: a, openLabel: o }) {
  let l = he(), s = (0, Nn.useRef)(null), u = (0, Nn.useRef)(/* @__PURE__ */ new Map()), c = (0, Nn.useRef)(), d = (0, Nn.useRef)(), f = yd();
  function p(g) {
    window.clearTimeout(d.current.timer), d.current.timer = window.setTimeout(v, g);
  }
  function v() {
    let g = d.current?.id;
    d.current = void 0, g !== void 0 && y();
  }
  (0, Nn.useLayoutEffect)(() => {
    if (n === void 0) {
      d.current && (d.current.id = void 0);
      return;
    }
    if (n === c.current) return;
    c.current = void 0;
    let g = u.current.get(n).offsetLeft - u.current.get(t[0].id).offsetLeft, m = s.current.scrollLeft !== g && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(d.current?.timer), d.current = void 0, m && (d.current = { id: n, timer: 0 }, p(900)), s.current.scrollTo({ left: g, behavior: m ? "smooth" : "instant" });
  }, [n]), (0, Nn.useEffect)(() => () => window.clearTimeout(d.current?.timer), []);
  function y() {
    if (!i || t.length < 2) return;
    let g = s.current, m = u.current.get(t[0].id), h = u.current.get(t[1].id), w = g.scrollWidth > g.clientWidth && g.scrollLeft >= g.scrollWidth - g.clientWidth - 1 ? t[t.length - 1] : t[Math.min(t.length - 1, Math.max(0, Math.round(g.scrollLeft / (h.offsetLeft - m.offsetLeft))))];
    if (d.current) {
      d.current.id !== void 0 && w.id === d.current.id ? (window.clearTimeout(d.current.timer), d.current = void 0) : p(150);
      return;
    }
    w.id !== n && (c.current = w.id, i(w.id));
  }
  return (0, ce.jsx)("div", { ...f, ref: s, className: "file-compare", role: "region", "aria-label": e6, tabIndex: 0, style: { gridTemplateRows: `auto repeat(${r.length}, auto)` }, onScroll: y, children: t.map((g, m) => {
    let h = (0, ce.jsxs)(ce.Fragment, { children: [(0, ce.jsxs)("span", { className: "file-compare-photo", children: [g.photo ? (0, ce.jsx)("img", { src: g.photo.src, alt: g.photo.alt, style: kr(g.photo), draggable: false }) : (0, ce.jsx)("span", { className: "file-compare-photo-name", "aria-hidden": "true", children: g.title }), (0, ce.jsxs)("span", { className: "file-compare-tags", children: [(0, ce.jsx)("b", { className: "file-pill", children: g.number }), (g.tag || g.starred) && (0, ce.jsxs)("span", { className: "file-badge", children: [g.starred && c9, g.starred && !g.tag && (0, ce.jsx)("span", { className: "file-visually-hidden", children: l.recommended }), g.tag] })] })] }), (0, ce.jsx)("strong", { className: "file-hover-underline", children: g.title }), a && o && (0, ce.jsxs)("span", { className: "file-compare-open", children: [(0, ce.jsx)("span", { className: "file-hover-underline", children: o }), (0, ce.jsx)("svg", { "aria-hidden": "true", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", children: (0, ce.jsx)("path", { d: "M10 16L13.6464 12.3536C13.8417 12.1583 13.8417 11.8417 13.6464 11.6464L10 8" }) })] })] });
    return (0, ce.jsxs)("article", { ref: (w) => {
      w ? u.current.set(g.id, w) : u.current.delete(g.id);
    }, className: `file-compare-column${g.id === n ? " is-selected" : ""}`, "aria-label": g.title, children: [a ? (0, ce.jsx)("button", { type: "button", className: "file-compare-head", "aria-label": l.view(g.title), onClick: () => a(g.id), children: h }) : (0, ce.jsx)("div", { className: "file-compare-head", children: h }), (0, ce.jsx)("dl", { children: r.map((w) => (0, ce.jsxs)("div", { className: `file-compare-cell${w.best === m ? " is-best" : ""}`, children: [(0, ce.jsx)("dt", { className: w.quiet ? "file-visually-hidden" : "file-cell-label", children: w.label }), (0, ce.jsx)("dd", { children: w.values[m] })] }, w.label)) })] }, g.id);
  }) });
}
var f9 = [0, 0.5, 1];
var U5 = (e6) => String(e6);
var ea = "var(--ds-teal)";
var ld = ["var(--ds-ink-2)", "var(--ds-ink-3)", "var(--ds-ink-4)"];
var rs = (e6) => ld[e6 % ld.length];
var h9 = (e6) => ({ "--file-series": rs(e6) });
var p9 = 350;
function Lm() {
  let [e6, t] = (0, pi.useState)(null), [r, n] = (0, pi.useState)(p9);
  return (0, pi.useLayoutEffect)(() => {
    if (!e6) return;
    let i = () => {
      let o = Math.round(e6.getBoundingClientRect().width);
      o > 0 && n(o);
    };
    i();
    let a = new ResizeObserver(i);
    return a.observe(e6), () => a.disconnect();
  }, [e6]), [t, r];
}
function gi({ label: e6, summary: t }) {
  return (0, T.jsxs)("div", { className: "file-chart-head", children: [(0, T.jsx)("span", { children: e6 }), t && (0, T.jsx)("span", { children: t })] });
}
function Mm(e6, t) {
  if (e6.some((a) => !Number.isFinite(a))) throw new RangeError("Chart values must be finite; use null for missing line observations.");
  let r = Math.min(...e6), n = Math.max(...e6);
  if (t) {
    if (!t.every(Number.isFinite) || t[0] >= t[1] || t[0] > r || t[1] < n) throw new RangeError("Chart bounds must be finite, ascending and contain every value.");
    return t;
  }
  let i = r === n ? Math.max(Math.abs(r) * 0.15, 1) : (n - r) * 0.15;
  return [r - i, n + i];
}
var nb = (e6) => [...e6].reduce((t, r) => t + (r >= "\u2E80" ? 2 : 1), 0);
function m9(e6) {
  let t = Math.floor(30 / e6.length);
  return e6.length <= 5 && e6.every((r) => nb(r.label) <= t * 2 && r.label.split(/\s+/).every((n) => nb(n) <= t));
}
function H5({ label: e6, data: t, format: r = U5, max: n, orientation: i = m9(t) ? "columns" : "bars" }) {
  let a = he(), o = We(), [l, s] = Lm();
  if (t.length === 0) return (0, T.jsxs)("div", { ...o, className: "file-chart", children: [(0, T.jsx)(gi, { label: e6 }), (0, T.jsx)("p", { children: a.noData })] });
  let u = [0, ...t.map((m) => m.value)], c = Math.min(...u), d = Math.max(...u), f = c === d ? 1 : (d - c) * 0.15, p = [c < 0 ? c - f : 0, d > 0 ? d + f : c < 0 ? 0 : 1], v = Mm(u, n === void 0 ? p : [c, n]), y = ad({ domain: v, range: i === "bars" ? [0, 250] : [120, 0] }), g = C7({ domain: t.map((m, h) => h), range: [0, s], paddingInner: 0.35, paddingOuter: 0.35 / 2 });
  return (0, T.jsxs)("div", { ...o, className: "file-chart file-drawn-chart", children: [(0, T.jsx)(gi, { label: e6 }), i === "bars" ? c < 0 ? (0, T.jsx)("div", { className: "file-signed-bars", children: t.map((m, h) => (0, T.jsxs)("div", { children: [(0, T.jsx)("span", { children: m.label }), (0, T.jsxs)("svg", { viewBox: "0 -2 250 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, T.jsx)("line", { x1: y(0), x2: y(0), y1: -2, y2: 22, stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" }), (0, T.jsx)(Z4, { x: Math.min(y(0), y(m.value)), y: 2, width: Math.abs(y(m.value) - y(0)), height: 16, fill: m.highlight ? ea : rs(h), stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" })] }), (0, T.jsx)("strong", { children: (0, T.jsx)("bdi", { children: m.valueLabel ?? r(m.value) }) })] }, h)) }) : (0, T.jsx)("div", { className: "file-filled-bars", children: t.map((m, h) => (0, T.jsxs)("div", { className: "file-filled-bar", children: [(0, T.jsx)("span", { className: "file-filled-bar-fill", style: { width: m.value > 0 ? `max(8px, ${m.value / (n ?? d) * 100}%)` : 0, background: ea } }), m.icon && (0, T.jsx)("span", { className: "file-filled-bar-icon", "aria-hidden": "true", children: m.icon }), (0, T.jsx)("span", { className: "file-filled-bar-label", children: m.label }), (0, T.jsxs)("span", { className: "file-filled-bar-value", children: [(0, T.jsx)("bdi", { children: m.valueLabel ?? r(m.value) }), m.note && (0, T.jsxs)("span", { className: "file-filled-bar-note", children: [" ", (0, T.jsx)("bdi", { children: m.note })] })] })] }, h)) }) : (0, T.jsxs)(T.Fragment, { children: [(0, T.jsxs)("svg", { ref: l, viewBox: `0 -20 ${s} 160`, role: "img", "aria-label": `${e6}: ${t.map((m) => `${m.label} ${m.valueLabel ?? r(m.value)}`).join(", ")}`, children: [y.ticks(3).map((m) => (0, T.jsx)("line", { x1: 0, x2: s, y1: y(m), y2: y(m), stroke: m === 0 ? "var(--ds-ink-2)" : "var(--ds-hairline)" }, m)), t.map((m, h) => (0, T.jsxs)("g", { children: [(0, T.jsx)(Z4, { x: g(h), y: Math.min(y(0), y(m.value)), width: g.bandwidth(), height: Math.abs(y(m.value) - y(0)), fill: m.highlight ? ea : rs(h), stroke: "var(--ds-ink-2)" }), (0, T.jsx)("text", { x: g(h) + g.bandwidth() / 2, y: y(m.value) + (m.value < 0 ? 16 : -6), textAnchor: "middle", fill: "var(--ds-ink-2)", fontSize: 13, children: m.valueLabel ?? r(m.value) })] }, h))] }), (0, T.jsx)("div", { className: "file-bar-labels", children: t.map((m, h) => (0, T.jsx)("span", { children: m.label }, h)) })] })] });
}
function g9({ label: e6, summary: t, headline: r, xName: n, data: i, points: a, range: o, target: l, xLabels: s = [], format: u = U5 }) {
  let c = he(), [d, f] = (0, pi.useState)(null), p = (0, pi.useRef)(false), [v, y] = Lm(), g = i ?? a.map((_, I) => ({ x: I, value: _, label: c.observationNumber(I + 1) }));
  if (g.some((_, I) => !Number.isFinite(_.x) || I > 0 && _.x <= g[I - 1].x)) throw new RangeError("Line coordinates must be finite and strictly increasing.");
  let m = g.filter((_) => _.value !== null), h = m.map((_) => _.value);
  if (l && h.push(l.value), h.some((_) => !Number.isFinite(_))) throw new RangeError("Line values must be finite; use null for missing observations.");
  if (m.length === 0) return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(gi, { label: e6, summary: t }), (0, T.jsx)("p", { children: c.noData })] });
  let w = Mm(h, o), b = i === void 0 && o ? (o[1] - o[0]) * 0.15 : 0, k = ad({ domain: [w[0] - b, w[1] + b], range: [120, 0] }), L = g[0].x, D = g[g.length - 1].x, x = ad({ domain: L === D ? [L - 1, D + 1] : [L, D], range: [8, y - 8] }), S = m.find((_) => _.x === d), N = S ?? m[m.length - 1], A = (_) => {
    let I = _.currentTarget.getBoundingClientRect(), re = (_.clientX - I.left) / I.width * y;
    f(m.reduce((Q, oe) => Math.abs(x(oe.x) - re) < Math.abs(x(Q.x) - re) ? oe : Q).x);
  }, P = (_) => `${_.label}: ${_.value === null ? c.noObservation : _.valueLabel ?? u(_.value)}`;
  return (0, T.jsxs)("div", { className: "file-chart file-drawn-chart", children: [r ? (0, T.jsx)("div", { className: "file-chart-head is-headline", "aria-live": "polite", children: (0, T.jsx)("span", { children: r(N) }) }) : (0, T.jsx)(gi, { label: e6, summary: t }), (0, T.jsxs)("svg", { ref: v, className: "file-line-plot", viewBox: `0 -15 ${y} 150`, "aria-label": e6, role: "group", onPointerDown: (_) => {
    _.currentTarget.setPointerCapture(_.pointerId), p.current = true, A(_);
  }, onPointerMove: (_) => {
    (p.current || _.pointerType === "mouse") && A(_);
  }, onPointerUp: (_) => {
    p.current = false, _.pointerType !== "mouse" && f(null);
  }, onPointerCancel: () => {
    p.current = false, f(null);
  }, onPointerLeave: (_) => {
    _.pointerType === "mouse" && !p.current && f(null);
  }, children: [l && (0, T.jsxs)(T.Fragment, { children: [(0, T.jsx)("line", { x1: 0, x2: y, y1: k(l.value), y2: k(l.value), stroke: "var(--ds-ink-2)", strokeDasharray: "4 3" }), (0, T.jsx)("text", { x: 4, y: k(l.value) - 7, fill: "var(--ds-ink-2)", stroke: "var(--ds-white)", strokeWidth: 3, paintOrder: "stroke", fontSize: 13, children: l.label })] }), S && (0, T.jsx)("line", { x1: x(S.x), x2: x(S.x), y1: 0, y2: 120, stroke: "var(--ds-ink-3)", strokeDasharray: "4 3", "aria-hidden": "true" }), (0, T.jsx)(O7, { data: g, defined: (_) => _.value !== null, x: (_) => x(_.x), y: (_) => k(_.value), stroke: ea, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }), m.map((_) => (0, T.jsx)("g", { tabIndex: 0, role: "img", "aria-label": P(_), onFocus: () => f(_.x), onBlur: () => f(null), children: (0, T.jsx)("circle", { cx: x(_.x), cy: k(_.value), r: 12, fill: "transparent" }) }, _.x)), S && (0, T.jsx)("circle", { cx: x(S.x), cy: k(S.value), r: 6, fill: ea, stroke: "var(--ds-white)", strokeWidth: 2, "aria-hidden": "true" })] }), (0, T.jsx)("div", { className: "file-chart-axis", children: (s.length ? s : [g[0].label, ...g.length > 1 ? [g[g.length - 1].label] : []]).map((_, I) => (0, T.jsx)("span", { children: _ }, I)) }), !r && (0, T.jsxs)("p", { className: "file-chart-readout", "aria-live": "polite", children: [(0, T.jsx)("span", { className: "file-chart-readout-point", children: P(N) }), l && (0, T.jsxs)("span", { children: [" \xB7 ", l.label, ": ", u(l.value), " (dashed)"] })] }), (0, T.jsxs)("details", { children: [(0, T.jsx)("summary", { children: c.chartData }), (0, T.jsx)(j5, { caption: e6, columns: [{ key: "label", label: n ?? c.observation }, { key: "value", label: c.value, numeric: true }], rows: g.map((_) => ({ id: String(_.x), cells: { label: _.label, value: _.value === null ? c.noObservation : _.valueLabel ?? u(_.value) } })) })] })] });
}
function v9(e6, t, r, n, i) {
  let a = (l) => e6.length === 1 ? t / 2 : l / (e6.length - 1) * t, o = ad({ domain: Mm(e6, n < i ? [n, i] : void 0), range: [r, 0] });
  return { x: a, y: o, d: e6.map((l, s) => `${s ? "L" : "M"}${a(s).toFixed(1)} ${o(l).toFixed(1)}`).join(" ") };
}
function y9({ label: e6, series: t }) {
  let r = he(), n = 110, i = 28;
  return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(gi, { label: e6 }), (0, T.jsx)("div", { className: "file-sparklines", children: t.map((a, o) => {
    if (a.values.length === 0) return (0, T.jsxs)("div", { className: "file-sparkline", children: [(0, T.jsx)("span", { children: a.name }), (0, T.jsx)("span", { children: r.noData }), (0, T.jsx)("bdi", { className: "file-sparkline-delta", children: a.delta })] }, a.name);
    let { d: l, x: s, y: u } = v9(a.values, n, i, Math.min(...a.values), Math.max(...a.values)), c = a.highlight ? ea : rs(o);
    return (0, T.jsxs)("div", { className: a.highlight ? "file-sparkline is-highlight" : "file-sparkline", children: [(0, T.jsx)("span", { className: "file-sparkline-name", children: a.name }), (0, T.jsxs)("svg", { viewBox: `0 -2 ${n} ${i + 4}`, "aria-hidden": "true", children: [(0, T.jsx)("path", { d: l, fill: "none", stroke: c, strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round" }), (0, T.jsx)("circle", { cx: s(a.values.length - 1), cy: u(a.values[a.values.length - 1]), r: 3, fill: c })] }), (0, T.jsx)("bdi", { className: "file-sparkline-delta", children: a.delta })] }, a.name);
  }) })] });
}
function w9({ label: e6, legend: t, rows: r, range: n, scaleLabels: i }) {
  let a = he(), [o, l] = n, s = (u) => `${((u - o) / (l - o || 1) * 100).toFixed(1)}%`;
  return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(gi, { label: e6, summary: t ?? a.rangeLegend }), (0, T.jsx)("div", { className: "file-ranges", children: r.map((u, c) => (0, T.jsxs)("div", { className: u.highlight ? "file-range is-highlight" : "file-range", style: h9(c), children: [(0, T.jsx)("span", { className: "file-range-label", title: u.label, children: u.label }), (0, T.jsxs)("div", { className: "file-range-track", children: [(0, T.jsx)("div", { className: "file-range-line" }), (0, T.jsx)("div", { className: "file-range-band", style: { left: s(u.low), width: `calc(${s(u.high)} - ${s(u.low)})` } }), (0, T.jsx)("div", { className: "file-range-now", style: { left: s(u.now) } })] })] }, u.label)) }), (0, T.jsxs)("div", { className: "file-range-scale", children: [(0, T.jsx)("span", {}), (0, T.jsx)("div", { className: "file-chart-axis", children: i.map((u, c) => (0, T.jsx)("span", { children: u }, c)) })] })] });
}
function x9({ label: e6, legend: t, parts: r }) {
  let n = (i) => ld[i % ld.length];
  return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(gi, { label: e6, summary: t }), (0, T.jsx)("div", { className: "file-stack-bar", role: "img", "aria-label": r.map((i) => `${i.label} ${i.share}%`).join(", "), children: r.map((i, a) => (0, T.jsx)("div", { style: { width: `${i.share}%`, background: n(a) } }, i.label)) }), (0, T.jsx)("div", { className: "file-stack-parts", children: r.map((i, a) => (0, T.jsxs)("div", { className: "file-stack-part", children: [(0, T.jsx)("span", { className: "file-stack-swatch", style: { background: n(a) } }), (0, T.jsx)("span", { children: i.label }), (0, T.jsxs)("bdi", { className: "file-stack-share", children: [i.share, "%"] })] }, i.label)) })] });
}
function b9({ label: e6, summary: t, points: r, xRange: n, yRange: i, axisLabels: a }) {
  let [o, l] = Lm(), s = l - 8, u = 140, c = (f) => (f - n[0]) / (n[1] - n[0] || 1) * s, d = (f) => u - (f - i[0]) / (i[1] - i[0] || 1) * u;
  return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(gi, { label: e6, summary: t }), (0, T.jsxs)("svg", { ref: o, viewBox: `-4 -8 ${s + 8} ${u + 12}`, role: "img", "aria-label": e6, children: [f9.map((f) => (0, T.jsx)("line", { x1: 0, x2: s, y1: f * u, y2: f * u, stroke: "var(--ds-hairline)", strokeWidth: 1 }, f)), r.map((f, p) => (0, T.jsxs)("g", { children: [(0, T.jsx)("circle", { cx: c(f.x), cy: d(f.y), r: f.highlight ? 6 : 5, fill: f.highlight ? ea : rs(p), stroke: "var(--ds-white)", strokeWidth: 1.5 }), f.label && (0, T.jsx)("text", { x: c(f.x) + 10, y: d(f.y) + 4, fontSize: 13, fontFamily: "var(--file-font-text)", fontWeight: f.highlight ? 600 : 350, style: { letterSpacing: "calc(-0.01em * var(--file-tracking))" }, fill: f.highlight ? "var(--ds-teal)" : "var(--ds-ink-2)", children: f.label })] }, p))] }), (0, T.jsx)("div", { className: "file-chart-axis", children: a.map((f, p) => (0, T.jsx)("span", { children: f }, p)) })] });
}
function B5({ children: e6 }) {
  return (0, ze.jsx)("div", { ...We(), className: "file-photo-cards", children: e6 });
}
function V5({ name: e6, detail: t, icon: r, photo: n, checked: i = false, open: a, onOpenChange: o, children: l }) {
  let [s, u] = (0, yo.useState)(false), c = yo.Children.count(l) > 0, d = (p) => {
    u(p), o?.(p);
  }, f = (0, ze.jsxs)(ze.Fragment, { children: [(0, ze.jsxs)("span", { className: "file-photo-card-photo", children: [(0, ze.jsx)(k5, { icon: r }), n?.src && (0, ze.jsx)("img", { src: n.src, alt: n.alt, style: kr(n), loading: "lazy" }), i && (0, ze.jsx)("span", { className: "file-row-check file-photo-card-check", role: "checkbox", "aria-checked": true, "aria-readonly": "true", "aria-label": e6 })] }), (0, ze.jsxs)("span", { className: "file-photo-card-text", children: [(0, ze.jsx)("span", { className: "file-strong", children: e6 }), t && (0, ze.jsx)("span", { className: "file-row-detail", children: t })] })] });
  return (0, ze.jsxs)("div", { ...We("loop"), className: "file-photo-card", children: [c ? (0, ze.jsx)("button", { type: "button", className: "file-photo-card-open", "aria-haspopup": "dialog", onClick: () => d(true), children: f }) : f, c && (a ?? s) && (0, ze.jsx)(W5, { name: e6, detail: t, photo: n, onClose: () => d(false), children: l })] });
}
function W5({ name: e6, detail: t, photo: r, onClose: n, children: i }) {
  let a = (0, yo.useRef)(null), o = Sm(a, true), l = () => o(n);
  return (0, ze.jsxs)("dialog", { ref: a, className: "file-drawer", "aria-label": e6, tabIndex: -1, onCancel: (s) => {
    s.preventDefault(), l();
  }, onClick: (s) => {
    if (s.target !== s.currentTarget) return;
    let u = s.currentTarget.getBoundingClientRect();
    (s.clientX < u.left || s.clientX > u.right || s.clientY < u.top || s.clientY > u.bottom) && l();
  }, children: [(0, ze.jsx)("div", { className: "file-drawer-header", children: (0, ze.jsx)(gd, { onClick: l }) }), r?.src && (0, ze.jsx)("img", { className: "file-drawer-photo", src: r.src, alt: r.alt, style: kr(r) }), (0, ze.jsxs)("hgroup", { className: "file-drawer-title", children: [(0, ze.jsx)("h2", { className: "file-group-heading", children: e6 }), t && (0, ze.jsx)("p", { className: "file-secondary", children: t })] }), (0, ze.jsx)("div", { className: "file-drawer-body", children: i })] });
}
var k9 = "M0.42 3.09L1.61 2.89L0.48 2.69L1.62 2.43L0.99 2.17L1.97 2.13L1.43 1.9L2.46 1.86L2.15 1.73L2.75 1.64L2.37 1.39L3.35 0.96L2.98 0.79L8.51 0.11L26.87 0.15L26.4 0.56L27.63 0.18L31.8 0.62L38.9 0.13L45.68 0.81L47.76 0.4L55.48 0.77L56.29 1.18L55.58 1.23L58.14 1.65L59.81 1.57L60.9 0.86L60.75 1.02L60.99 1.16L60.77 1.29L60.96 1.36L60.12 1.53L61 1.98L60.66 2.11L60.78 2.4L60.62 2.54L60.91 2.62L60.59 2.74L60.77 2.86L60.64 3.13L60.21 3.27L60.83 4.03L60.31 4.49L60.77 4.95L60.3 5.23L60.56 5.37L60.37 5.65L60.88 5.7L60.33 5.9L60.73 6.04L60.24 6.22L60.41 6.56L53.72 6.69L51.56 7.12L53.3 7.17L53.68 7.37L52.95 7.49L43.88 7.49L43.34 7.17L44.31 7.17L44.04 6.91L36.19 6.62L21.85 7.21L21.55 6.53L20.27 6.65L21.36 6.91L19.71 7.23L16.12 7.16L16.75 7.45L16.16 7.64L16.78 7.65L15.91 7.79L6.54 7.78L2.19 7.22L2.59 6.92L1.52 6.51L1.67 6.34L1.46 6.11L1.89 6.11L1.25 5.8L1.75 5.46L1.07 5.17L1.42 5.03L1.18 4.66L1.6 4.6L0.78 4.06L1.65 3.81L0.57 3.8L1.45 3.75L1.26 3.62L1.67 3.27L1.31 3.25L1.96 3.02L0.68 3.51ZM4.51 7.91L5.27 7.67ZM11.88 7.73L12.5 7.71ZM18.52 7.52L19.25 7.58ZM48.59 7.44L49.2 7.51ZM56.71 7.35L57.69 7.39ZM46.44 7.35L47.22 7.29ZM42.12 7.21L42.92 7.23ZM40.43 7.11L41.23 7.11ZM44.47 7.25L44.94 7.28ZM19.76 7.21L20.66 7.19ZM54.52 7.24L55.14 7.2ZM46.78 7.12L49.14 7.11ZM25.38 7L25.99 7.05ZM40.06 7.06L40.64 6.92ZM17.92 6.98L18.45 6.98ZM31.56 6.87L32.37 6.87ZM51.56 6.74L53.26 6.67ZM59.1 6.78L59.62 6.72ZM21.76 6.42L22.95 6.75ZM16.15 6.52L16.67 6.42ZM17.54 6.49L18.05 6.51ZM0.81 3.97L1.43 3.86ZM58.65 2.16L59.99 2.16ZM0 2.15L0.9 2.03ZM57.21 1.79L57.78 2.15L58.45 1.72ZM0.39 1.96L0.96 1.94ZM59.2 1.89L60.35 1.77ZM55.93 1.38L57.07 1.33ZM59.1 1.38L59.57 1.39ZM57.17 1.29L58.35 1.28ZM59.18 1.23L59.86 1.17ZM55.19 1.1L55.75 1.02ZM53.92 1.05L54.38 1.08ZM2.03 0.84L2.99 0.9ZM59.36 1.02L59.87 1.09ZM56.26 0.83L56.73 0.76ZM46.89 0.54L47.4 0.59ZM48.54 0.56L51.82 0.61ZM28.76 0.57L29.23 0.53ZM30.84 0.35L32.27 0.45ZM32.23 0.33L33.89 0.31ZM39.33 0.17L40.33 0.19Z";
var E9 = "0 0 61 8";
var ib = "http://www.w3.org/2000/svg";
var ab = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function R9(e6) {
  let t = [];
  for (let r of e6.filter((n) => n.width > 0 && n.height > 0).sort((n, i) => n.top - i.top || n.left - i.left)) {
    let n = r.top + r.height / 2, i = t.find((l) => n > l.top && n < l.top + l.height);
    if (!i) {
      t.push({ ...r });
      continue;
    }
    let a = Math.max(i.left + i.width, r.left + r.width), o = Math.max(i.top + i.height, r.top + r.height);
    i.left = Math.min(i.left, r.left), i.top = Math.min(i.top, r.top), i.width = a - i.left, i.height = o - i.top, i.size = Math.max(i.size, r.size);
  }
  return t;
}
function S9(e6, t, r) {
  if (r.length === 0) return "loop";
  if (e6 === "stroke" || e6 === "loop") return e6;
  let n = r[r.length - 1];
  return r.length <= 3 && t.height <= n.top + n.height - r[0].top + 48 ? "stroke" : "loop";
}
function C9(e6) {
  let t = Math.round(Math.max(160, Math.min(550, 1400 / e6)));
  return Array.from({ length: e6 }, (r, n) => ({ ms: t, wait: Math.round(n * t * 0.9) }));
}
function D9(e6, t, r, n, i, a) {
  let o = r - e6 - 2 * i, l = n - t - 2 * i, s = Math.PI / 2 * i, u = (d, f, p, v) => {
    let y = p + v / s * (Math.PI / 2);
    return [d + i * Math.cos(y), f + i * Math.sin(y), Math.cos(y), Math.sin(y)];
  }, c = a;
  return c < o ? [e6 + i + c, t, 0, -1] : (c -= o, c < s ? u(r - i, t + i, -Math.PI / 2, c) : (c -= s, c < l ? [r, t + i + c, 1, 0] : (c -= l, c < s ? u(r - i, n - i, 0, c) : (c -= s, c < o ? [r - i - c, n, 0, 1] : (c -= o, c < s ? u(e6 + i, n - i, Math.PI / 2, c) : (c -= s, c < l ? [e6, n - i - c, -1, 0] : u(e6 + i, t + i, Math.PI, c - l)))))));
}
var Kt = (e6) => Math.round(e6 * 10) / 10;
function N9(e6, t) {
  let r = 7 + e6 + 3, n = 7 + t + 3, i = Math.min(18, (r - 4) / 4, (n - 4) / 4), a = r - 4 - 2 * i, o = 2 * (a + n - 4 - 2 * i) + 2 * Math.PI * i, l = a * 0.22, s = a * 0.42, u = Math.round(Math.max(24, Math.min(160, (o + s) / 8))), c = [];
  for (let f = 0; f <= u; f++) {
    let p = (o + s) * f / u, [v, y, g, m] = D9(4, 4, r, n, i, (l + p) % o), h = (p < o ? -1 + 4.7 * (p / o) : 3.7 + 3.2 * ((p - o) / s)) + 0.7 * Math.sin(p / 23 + e6) + 0.4 * Math.sin(p / 9 + t);
    c.push([v + g * h, y + m * h]);
  }
  let d = `M${Kt(c[0][0])} ${Kt(c[0][1])}`;
  for (let f = 0; f < c.length - 1; f++) {
    let p = c[Math.max(0, f - 1)], v = c[f], y = c[f + 1], g = c[Math.min(c.length - 1, f + 2)];
    d += `C${Kt(v[0] + (y[0] - p[0]) / 6)} ${Kt(v[1] + (y[1] - p[1]) / 6)} ${Kt(y[0] - (g[0] - v[0]) / 6)} ${Kt(y[1] - (g[1] - v[1]) / 6)} ${Kt(y[0])} ${Kt(y[1])}`;
  }
  return d;
}
function L9(e6, t) {
  return Math.round(Math.max(600, Math.min(1100, 400 + (e6 + t) * 0.96)));
}
function M9(e6) {
  for (let t of e6.querySelectorAll("[data-live-mark-text]")) if (t.closest("[data-live-id]") === e6) return t;
  return e6;
}
function P9(e6) {
  let t = [], r = e6.closest("dialog"), n = document.createTreeWalker(e6, NodeFilter.SHOW_TEXT), i = document.createRange();
  for (let a = n.nextNode(); a; a = n.nextNode()) {
    let o = a.parentElement;
    if (o.closest(".file-visually-hidden") || o.closest("dialog") !== r) continue;
    let l = parseFloat(getComputedStyle(o).fontSize);
    i.selectNodeContents(a);
    for (let s of i.getClientRects()) t.push({ left: s.left, top: s.top, width: s.width, height: s.height, size: l });
  }
  return t;
}
function ob(e6) {
  for (let r of e6.children) if (r.hasAttribute("data-live-marks")) return r;
  let t = document.createElement("div");
  return t.setAttribute("data-live-marks", ""), t.setAttribute("aria-hidden", "true"), e6.appendChild(t);
}
function lb(e6, t, r, n, i, a, o) {
  let l = document.createElementNS(ib, "svg");
  l.setAttribute("data-live-drawn", e6), l.setAttribute("data-live-for", t), l.setAttribute("viewBox", n), l.setAttribute("preserveAspectRatio", "none"), l.style.cssText = `left:${Kt(r.left)}px;top:${Kt(r.top)}px;width:${Kt(r.width)}px;height:${Kt(r.height)}px;--file-live-mark-ms:${a}ms;--file-live-mark-wait:${o}ms`;
  let s = document.createElementNS(ib, "path");
  return s.setAttribute("d", i), e6 === "loop" && s.setAttribute("pathLength", "1"), l.appendChild(s), l;
}
function _9(e6, t) {
  let r = () => {
    i.disconnect(), clearTimeout(a);
  }, n = () => {
    r(), t();
  }, i = new IntersectionObserver((o) => o.some((l) => l.intersectionRatio >= 0.5) && n(), { threshold: 0.5 }), a = setTimeout(n, 700);
  return i.observe(e6), r;
}
var A9 = class {
  constructor() {
    __publicField(this, "drawn", /* @__PURE__ */ new Map());
  }
  point(e6, t, r) {
    let n = this.drawn.get(e6);
    if (n?.id === t && n.element === r) {
      n.nodes.length > 0 && this.stay(e6, n);
      return;
    }
    n && this.release(n, 200);
    let i = { id: t, element: r, nodes: [], drawMs: 0, stop: () => {
    } };
    this.drawn.set(e6, i), i.stop = _9(r, () => this.draw(e6, i));
  }
  check() {
    for (let [e6, t] of this.drawn) {
      if (!t.place) continue;
      let r = t.element.isConnected ? this.place(t.element) : void 0;
      r && Math.abs(r.left - t.place.left) < 1 && Math.abs(r.top - t.place.top) < 1 && Math.abs(r.width - t.place.width) < 1 && Math.abs(r.height - t.place.height) < 1 || (this.drawn.delete(e6), this.release(t, 200));
    }
  }
  area(e6) {
    return e6.closest("dialog") ?? document.body;
  }
  within(e6, t) {
    let r = ob(this.area(e6)).getBoundingClientRect();
    return { left: t.left - r.left, top: t.top - r.top, width: t.width, height: t.height };
  }
  place(e6) {
    return this.within(e6, e6.getBoundingClientRect());
  }
  draw(e6, t) {
    if (!t.element.isConnected) {
      this.drawn.delete(e6);
      return;
    }
    let r = ob(this.area(t.element)), n = this.place(t.element), i = R9(P9(M9(t.element)));
    if (S9(t.element.getAttribute("data-live-mark"), n, i) === "stroke") {
      let a = C9(i.length);
      if (i.forEach((o, l) => {
        let s = this.within(t.element, o), u = { left: s.left - 0.18 * o.size, top: s.top + s.height - (0.13 + 0.42) * o.size, width: s.width + 2 * 0.18 * o.size, height: 0.42 * o.size };
        t.nodes.push(lb("stroke", t.id, u, E9, k9, a[l].ms, a[l].wait));
      }), t.drawMs = a[a.length - 1].wait + a[a.length - 1].ms, getComputedStyle(t.element).direction === "rtl") for (let o of t.nodes) o.setAttribute("data-rtl", "");
    } else {
      let a = Math.max(n.left, 10), o = Math.min(n.left + n.width, this.area(t.element).clientWidth - 10) - a, l = { left: a - 7, top: n.top - 7, width: o + 14, height: n.height + 14 };
      t.drawMs = L9(o, n.height), t.nodes.push(lb("loop", t.id, l, `0 0 ${Kt(l.width)} ${Kt(l.height)}`, N9(o, n.height), t.drawMs, 0));
    }
    ab() && (t.drawMs = 0), t.place = n;
    for (let a of t.nodes) r.appendChild(a);
    r.getBoundingClientRect();
    for (let a of t.nodes) a.setAttribute("data-phase", "shown");
    this.stay(e6, t);
  }
  stay(e6, t) {
    clearTimeout(t.hold), t.hold = setTimeout(() => {
      this.drawn.get(e6) === t && this.drawn.delete(e6), this.release(t, 400);
    }, t.drawMs + 1100);
  }
  release(e6, t) {
    e6.stop(), clearTimeout(e6.hold);
    for (let r of e6.nodes) {
      if (ab()) {
        r.remove();
        continue;
      }
      r.style.setProperty("--file-live-mark-fade", `${t}ms`), r.setAttribute("data-phase", "leaving"), setTimeout(() => r.remove(), t);
    }
  }
};
var T9 = 30;
var F9 = 500;
var $9 = 250;
var z9 = 5;
var O9 = 360;
var I9 = 200;
var j9 = 2e3;
var U9 = 280;
var H9 = "cubic-bezier(0.2, 0.7, 0.2, 1)";
var qc = () => [...document.querySelectorAll("[data-live-id]")];
var H0 = () => [...document.querySelectorAll("[data-live-reveal]")];
var q5 = [];
var B9 = /* @__PURE__ */ new Set(["PhotoCard"]);
var sb = 16;
function V9(e6, t) {
  let r = e6.getBoundingClientRect(), n = e6.querySelector(".file-drawer-header")?.getBoundingClientRect().bottom ?? r.top, i = r.bottom - (parseFloat(getComputedStyle(e6).scrollPaddingBottom) || 0), a = t.getBoundingClientRect(), o = i - n - a.height, l = o > 2 * sb ? o / 2 : sb, s = matchMedia("(prefers-reduced-motion: reduce)").matches;
  e6.scrollTo({ top: e6.scrollTop + a.top - n - l, behavior: s ? "auto" : "smooth" });
}
function Gl(e6, t) {
  let r = e6.nodes;
  return t.op === "update" ? r[t.id] !== void 0 : t.op === "add" ? !t.parent || r[t.parent] !== void 0 : true;
}
var W9 = class {
  constructor(e6) {
    __publicField(this, "base", T8());
    __publicField(this, "data", this.base);
    __publicField(this, "seq", null);
    __publicField(this, "own", []);
    __publicField(this, "sending", Promise.resolve());
    __publicField(this, "reading", false);
    __publicField(this, "pending", []);
    __publicField(this, "started", false);
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "marks", new A9());
    __publicField(this, "open", null);
    __publicField(this, "details", /* @__PURE__ */ new Set());
    __publicField(this, "entering", /* @__PURE__ */ new Map());
    __publicField(this, "gliding", /* @__PURE__ */ new WeakMap());
    __publicField(this, "enterSlot", 0);
    __publicField(this, "itemOf", /* @__PURE__ */ new WeakMap());
    __publicField(this, "lists", /* @__PURE__ */ new Map());
    __publicField(this, "subscribe", (e6) => (this.listeners.add(e6), () => {
      this.listeners.delete(e6);
    }));
    __publicField(this, "getData", () => this.data);
    __publicField(this, "getOpen", () => this.open);
    this.runtime = e6;
  }
  setOpen(e6) {
    this.open !== e6 && (this.open = e6, this.emit());
  }
  holdDetail(e6) {
    return this.details.add(e6), () => {
      this.details.delete(e6);
    };
  }
  drawerOf(e6) {
    let t = this.data.nodes;
    for (let r = e6; r !== void 0; r = Object.keys(t).find((n) => t[n].children.includes(r))) {
      let n = t[r];
      if (n && n.children.length > 0 && (B9.has(n.type) || this.details.has(r))) return r;
    }
    return null;
  }
  start() {
    if (this.started || typeof window > "u") return;
    this.started = true;
    let e6 = this.runtime()?.live;
    e6?.subscribe((r) => this.receive(r));
    let t = this.read();
    t && e6?.hold?.(t);
  }
  item(e6) {
    let t = this.data.nodes[e6];
    if (t?.type !== cm) return;
    let r = this.itemOf.get(t);
    return r || (r = { ...t.props, id: e6 }, this.itemOf.set(t, r)), r;
  }
  items(e6) {
    let t = this.data.nodes[e6];
    if (t?.type !== um) return q5;
    let r = t.children.map((a) => this.data.nodes[a]), n = this.lists.get(e6);
    if (n?.collection === t && r.every((a, o) => a === n.nodes[o])) return n.items;
    let i = t.children.map((a) => this.item(a));
    return this.lists.set(e6, { collection: t, nodes: r, items: i }), i;
  }
  emit() {
    for (let e6 of [...this.listeners]) e6();
  }
  read() {
    let e6 = this.runtime();
    if (!(this.reading || !e6?.request)) return this.reading = true, e6.request("live.read", null).then((t) => {
      this.reading = false, t.status === "ok" && typeof t.seq == "number" && typeof t.data == "string" && (this.seq === null || t.seq > this.seq) ? this.load(t.seq, JSON.parse(t.data)) : this.drain(), t.status === "ok" && this.readBehind();
    }, () => {
      this.reading = false, this.drain();
    });
  }
  readBehind() {
    let e6 = this.seq, t = this.own.filter((n) => n.at !== void 0 && (e6 === null || n.at > e6));
    if (t.length === 0) return;
    let r = t[t.length - 1];
    r.behind = (r.behind ?? 0) + 1, r.behind === 1 ? this.read() : r.behind <= z9 && setTimeout(() => {
      this.own.includes(r) && this.read();
    }, $9 * 2 ** (r.behind - 2));
  }
  load(e6, t) {
    this.base = t, this.seq = e6, this.show(), this.drain();
  }
  show() {
    let e6 = this.seq;
    e6 !== null && (this.own = this.own.filter((t) => t.at === void 0 || t.at > e6)), this.data = this.own.reduce((t, r) => Gl(t, r.op) ? Hc(t, r.op) : t, this.base);
  }
  drain() {
    let e6 = this.pending;
    this.pending = [];
    for (let t of e6) this.apply(t);
    this.emit();
  }
  inStep(e6) {
    return this.seq !== null && e6.seq === this.seq + 1;
  }
  apply(e6) {
    this.inStep(e6) && (Gl(this.base, e6.op) && (this.base = Hc(this.base, e6.op)), this.seq = e6.seq, this.show());
  }
  change(e6) {
    let t = new Map(qc().map((n) => [n, n.getBoundingClientRect()])), r = new Set(H0());
    e6(), this.emit(), requestAnimationFrame(() => this.settle(t, r));
  }
  write(e6) {
    Gl(this.data, e6) && this.change(() => {
      this.base = Hc(this.base, e6), this.show();
    });
  }
  edit(e6) {
    let t = this.runtime();
    if (!t?.request) return this.write(e6);
    if (!Gl(this.data, e6)) return;
    let r = { op: e6 };
    this.change(() => {
      this.own.push(r), this.show();
    });
    let n = async () => {
      for (; ; ) {
        let i = await t.request("live.write", { op: e6 }).catch(() => ({ status: "unknown" }));
        if (i.status !== "rate_limited") return i;
        await new Promise((a) => setTimeout(a, Math.max(i.retryAfterMs ?? 0, F9)));
      }
    };
    this.sending = this.sending.then(n).then((i) => this.answer(r, i)).catch((i) => {
      console.error(i), this.own = this.own.filter((a) => a !== r), this.show(), this.read();
    });
  }
  answer(e6, t) {
    if (this.own.includes(e6)) {
      if (t.status === "local") return this.own = this.own.filter((r) => r !== e6), this.change(() => {
        Gl(this.base, e6.op) && (this.base = Hc(this.base, e6.op)), this.show();
      });
      if (t.status === "ok" && typeof t.seq == "number") return t.applied ? e6.at = t.seq : this.own = this.own.filter((r) => r !== e6), t.applied && !this.reading && this.inStep({ seq: t.seq }) ? this.change(() => this.apply({ seq: t.seq, op: e6.op })) : ((this.seq === null || t.seq > this.seq) && this.read(), this.change(() => this.show()));
      this.own = this.own.filter((r) => r !== e6), this.change(() => this.show()), t.status === "unknown" && this.read();
    }
  }
  receive(e6) {
    if (e6.kind === "resync") this.read();
    else if (e6.kind === "op") {
      if (this.seq !== null && e6.seq <= this.seq) return;
      if (this.reading || !this.inStep(e6)) {
        this.pending.push(e6), this.read();
        return;
      }
      let t = this.data.nodes, r = new Map(qc().map((i) => [i, i.getBoundingClientRect()])), n = new Set(H0());
      this.apply(e6), e6.op.op === "add" && !(e6.op.id in t) && this.entering.set(e6.op.id, this.nextEnter()), this.emit(), requestAnimationFrame(() => this.settle(r, n));
    } else this.setOpen(this.drawerOf(e6.id)), this.focus(e6, T9);
  }
  nextEnter() {
    let e6 = performance.now();
    return this.enterSlot = Math.min(Math.max(e6, this.enterSlot + I9), e6 + j9), this.enterSlot - e6;
  }
  settle(e6, t) {
    let r = qc();
    for (let o of r) this.gliding.get(o)?.cancel();
    let n = H0().filter((o) => !t.has(o));
    for (let o of n) {
      let l = r.find((s) => o.contains(s) && this.entering.has(s.getAttribute("data-live-id")));
      this.enter(o, l ? this.entering.get(l.getAttribute("data-live-id")) : this.nextEnter());
    }
    let i = new Map(r.map((o) => [o, o.getBoundingClientRect()])), a = /* @__PURE__ */ new Map();
    for (let o of r) {
      let l = e6.get(o), s = this.entering.get(o.getAttribute("data-live-id"));
      if (!l) {
        s !== void 0 && !n.some((v) => v.contains(o)) && this.enter(o, s);
        continue;
      }
      let u = i.get(o), c = { x: l.left - u.left, y: l.top - u.top };
      a.set(o, c);
      let d = o.parentElement?.closest("[data-live-id]"), f = (d && a.get(d)) ?? { x: 0, y: 0 }, p = { x: c.x - f.x, y: c.y - f.y };
      Math.abs(p.x) < 1 && Math.abs(p.y) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches || this.gliding.set(o, o.animate([{ transform: `translate(${p.x}px, ${p.y}px)` }, { transform: "none" }], { duration: U9, easing: H9 }));
    }
    this.entering.clear(), this.marks.check();
  }
  enter(e6, t) {
    e6.style.setProperty("--file-live-enter-delay", `${Math.round(t)}ms`), e6.setAttribute("data-live-enter", ""), setTimeout(() => this.endEnter(e6), t + O9);
  }
  endEnter(e6) {
    e6.removeAttribute("data-live-enter"), e6.style.removeProperty("--file-live-enter-delay");
  }
  focus(e6, t) {
    let r = qc().find((i) => i.getAttribute("data-live-id") === e6.id);
    if (!r) {
      t > 0 && requestAnimationFrame(() => this.focus(e6, t - 1));
      return;
    }
    if (this.open === e6.id) return;
    let n = r.closest("dialog");
    n ? V9(n, r) : this.runtime()?.live?.reveal(e6.request, r);
    for (let i = r; i; i = i.parentElement?.closest("[data-live-id]")) this.endEnter(i), this.gliding.get(i)?.cancel();
    this.marks.point(e6.actor, e6.id, r);
  }
};
var jt = new W9(() => window.instinctFile);
function ss(e6, t) {
  return jt.start(), (0, Y5.useSyncExternalStore)(jt.subscribe, e6, () => t);
}
function G5() {
  return ss(jt.getOpen, null);
}
function Pm(e6) {
  return ss(() => jt.getData().nodes[e6], void 0);
}
function Y9(e6, t) {
  let r = ss(() => jt.getData().values[e6], void 0);
  return r === void 0 ? t : r;
}
function K5(e6) {
  return ss(() => jt.items(e6), q5);
}
function q9(e6) {
  return ss(() => jt.item(e6), void 0);
}
var Gc = "owner";
var G9 = () => `item-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
function X5(e6) {
  return { add(t, r) {
    jt.getData().nodes[e6] || jt.write({ actor: Gc, op: "add", id: e6, type: um });
    let n = G9();
    return jt.edit({ actor: Gc, op: "add", id: n, parent: e6, after: r, type: cm, props: t }), n;
  }, update(t, r) {
    jt.edit({ actor: Gc, op: "update", id: t, props: r });
  }, remove(t) {
    jt.edit({ actor: Gc, op: "remove", id: t });
  } };
}
function di(e6) {
  return typeof e6 == "string" ? e6 : "";
}
function K9({ props: e6, children: t }) {
  let r = (0, Cb.useContext)(pd), n = G5() === r;
  return (0, Se.jsx)(V5, { ...e6, open: n, onOpenChange: (i) => jt.setOpen(i ? r : null), children: t });
}
var X9 = { Region: (e6, t) => (0, Se.jsx)(Se.Fragment, { children: t }), Group: (e6, t) => (0, Se.jsx)(R5, { ...e6, children: t }), Rows: (e6, t) => (0, Se.jsx)(C5, { ...e6, children: t }), PhotoCards: (e6, t) => (0, Se.jsx)(B5, { children: t }), Text: (e6, t) => (0, Se.jsx)(N5, { children: t }), Header: (e6) => (0, Se.jsx)(E5, { ...e6 }), Row: (e6) => (0, Se.jsx)(D5, { ...e6 }), PhotoCard: (e6, t) => (0, Se.jsx)(K9, { props: e6, children: t }), Facts: (e6) => (0, Se.jsx)(wd, { ...e6 }), Heading: (e6) => (0, Se.jsx)(L5, { sub: typeof e6.sub == "string" ? e6.sub : void 0, children: di(e6.text) }), Paragraph: (e6) => (0, Se.jsx)(M5, { children: di(e6.text) }), Bullets: (e6) => (0, Se.jsx)(P5, { ...e6 }), KeySentence: (e6) => (0, Se.jsx)(_5, { children: di(e6.text) }), Callout: (e6) => (0, Se.jsx)($5, { title: di(e6.title), tone: e6.tone, children: di(e6.text) }), NumberedList: (e6) => (0, Se.jsx)(z5, { ...e6 }), Table: (e6) => (0, Se.jsx)(O5, { ...e6 }), Caption: (e6) => (0, Se.jsx)(T5, { children: di(e6.text) }), Rule: () => (0, Se.jsx)(F5, {}), Closing: (e6) => (0, Se.jsx)(I5, { children: di(e6.text) }), Figure: (e6) => (0, Se.jsx)(A5, { ...e6 }), Photos: (e6) => (0, Se.jsx)(Nm, { ...e6 }), BarChart: (e6) => (0, Se.jsx)(H5, { ...e6 }), ButtonLink: (e6) => (0, Se.jsx)(y5, { ...e6, children: di(e6.label) }) };
var ub = /* @__PURE__ */ new Set();
function Q5(e6, t) {
  let r = `${e6}:${t}`;
  ub.has(r) || (ub.add(r), console.warn(`Live node "${e6}" ${t}`));
}
var Q9 = class extends dd.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { failed: false });
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e6) {
    Q5(this.props.id, `could not render as ${this.props.node.type}: ${e6.message}`);
  }
  componentDidUpdate(e6) {
    this.state.failed && e6.node !== this.props.node && this.setState({ failed: false });
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
};
var Z5 = (0, dd.memo)(function({ id: e6 }) {
  let t = Pm(e6);
  if (!t || t.type === um || t.type === cm) return null;
  let r = X9[t.type];
  if (!r) return Q5(e6, `has unknown type "${t.type}"; this File's kit cannot render it`), null;
  let n = t.children.map((i) => (0, Xl.jsx)(Z5, { id: i }, i));
  return (0, Xl.jsx)(Q9, { id: e6, node: t, children: (0, Xl.jsx)(pd.Provider, { value: e6, children: r(t.props, n) }) });
});
function J5({ id: e6 }) {
  return (0, Xl.jsx)(Z5, { id: e6 });
}
function Z9(e6) {
  let t = Pm(e6)?.children ?? [], r = G5() === e6;
  return (0, e3.useEffect)(() => jt.holdDetail(e6), [e6]), { open: r, onOpenChange: (n) => jt.setOpen(n ? e6 : null), children: t.map((n) => (0, t3.jsx)(J5, { id: n }, n)) };
}
function J9(e6) {
  return (0, r3.jsx)("div", { ...e6, "data-live-reveal": "" });
}
var eN = { label: "Let\u2019s buy this", request: "I want this product. Check the current offer and prepare checkout for the selected variant. Resolve only essential missing choices in our conversation.", kind: "checkout" };
function xd(e6, t) {
  let r = he(), n = sm(), i = Rb(), a = (0, ra.useRef)(false), [o, l] = (0, ra.useState)(null), [s, u] = (0, ra.useState)([]), c = t.photos[0], d = { type: "shopping.action", action: eN, product: { number: e6.number, title: e6.title, brand: e6.brand ?? null, meta: e6.meta ?? null, price: t.price ?? null, merchant: t.merchant ?? null, selection: t.selection ?? null, variant: t.variant ? { title: t.options.map((h) => t.chosen[h.name]).join(" / "), price: t.variant.price ?? null, listPrice: t.variant.listPrice ?? null, available: t.variant.available ?? null } : null, photo: c ? { src: c.src.startsWith("data:") ? null : c.src, alt: c.alt } : null } }, f = JSON.stringify(d), p = o === f, v = s.includes(f), y = p && ["forbidden", "invalid", "conflict", "unavailable"].includes(i.status), g = async () => {
    if (!(a.current || i.canRetry || v || y)) {
      a.current = true, l(f);
      try {
        (await i.wakeAgent({ content: d })).status === "accepted" && u((h) => [...h, f]);
      } finally {
        a.current = false;
      }
    }
  }, m = async () => {
    (await i.retry()).status === "accepted" && o && u((h) => [...h, o]);
  };
  return { available: n.isOwnerUser && e6.merchant !== void 0, soldOut: t.variant?.available === false, sent: v, sending: p && i.busy, disabled: i.busy || i.canRetry || i.retryAfterMs > 0 || v || y, send: g, canRetry: i.canRetry, retryDisabled: i.busy || i.retryAfterMs > 0, retry: m, message: o && !["sending", "accepted"].includes(i.status) ? `${r.buy}: ${i.message}` : "" };
}
function tN() {
  return (0, Pt.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: (0, Pt.jsx)("path", { d: "M20.5 12C20.5 9.76676 19.686 8.06004 18.2871 6.89355C16.8661 5.70886 14.7409 5 12 5C9.25912 5 7.13392 5.70886 5.71288 6.89355C4.31396 8.06004 3.49999 9.76677 3.49999 12C3.49999 12.4778 3.67754 13.2204 3.91698 13.9678C4.14619 14.6832 4.39417 15.2886 4.45995 15.4463C4.47153 15.474 4.45918 15.4447 4.47753 15.4883L4.51269 15.5781L4.55273 15.6973C4.71413 16.2258 4.88032 17.3955 4.10253 18.9609C4.45806 18.9447 4.80995 18.8667 5.14062 18.752C5.48117 18.6338 5.77064 18.4882 5.9746 18.3721C6.07544 18.3146 6.15337 18.2661 6.20312 18.2334C6.22792 18.2171 6.2459 18.2042 6.25585 18.1973C6.25889 18.1952 6.26114 18.1935 6.26269 18.1924C6.57078 17.9671 6.98047 17.9376 7.31835 18.1152C8.64944 18.8149 10.295 19 12 19C14.7409 19 16.8661 18.2911 18.2871 17.1064C19.686 15.94 20.5 14.2332 20.5 12ZM22.5 12C22.5 14.7665 21.4668 17.06 19.5674 18.6436C17.6898 20.2087 15.0646 21 12 21C10.3808 21 8.55858 20.8483 6.91699 20.1357C6.63773 20.2919 6.25326 20.4829 5.79589 20.6416C4.84476 20.9715 3.45924 21.2047 2.07226 20.5479C1.80018 20.419 1.59992 20.1742 1.52831 19.8818C1.45679 19.5894 1.52128 19.28 1.70312 19.04C2.39144 18.1322 2.60883 17.4279 2.66894 16.9775C2.72939 16.5244 2.63731 16.2736 2.63476 16.2666L2.63378 16.2646C2.63187 16.2601 2.63059 16.2546 2.62695 16.2461C2.62373 16.2386 2.61901 16.2282 2.61425 16.2168L2.61327 16.2158C2.53665 16.0321 2.2661 15.369 2.01269 14.5781C1.76944 13.8189 1.49999 12.8165 1.49999 12C1.49999 9.23347 2.5332 6.93995 4.43261 5.35645C6.31017 3.79128 8.93544 3 12 3C15.0646 3 17.6898 3.79129 19.5674 5.35645C21.4668 6.93996 22.5 9.23348 22.5 12Z" }) });
}
function rN(e6) {
  return { idle: { icon: (0, Pt.jsx)(tN, {}), label: e6.buy, shortLabel: e6.buyShort, variant: "active" }, sending: { icon: (0, Pt.jsx)(Y7, { className: "file-spin", size: 16 }), label: e6.sending, variant: "disabled" }, sent: { icon: (0, Pt.jsx)(g5, { size: 16 }), label: e6.sentToInstinct, shortLabel: e6.sent, variant: "disabled" } };
}
function ns({ state: e6 }) {
  let t = he(), r = (0, ra.useMemo)(() => rN(t), [t]);
  return e6.available ? (0, Pt.jsxs)("div", { className: "file-product-actions", children: [e6.soldOut ? (0, Pt.jsx)(Mn, { className: "file-product-action", pill: true, "data-kind": "checkout", disabled: true, children: t.soldOut }) : (0, Pt.jsx)(Mn, { className: "file-product-action", variant: "primary", pill: true, "data-kind": "checkout", "data-sent": e6.sent, disabled: e6.disabled, onClick: () => {
    e6.send();
  }, states: r, state: e6.sending ? "sending" : e6.sent ? "sent" : "idle" }), e6.message && (0, Pt.jsxs)("p", { className: "file-caption", role: "status", children: [e6.message, e6.canRetry && (0, Pt.jsxs)(Pt.Fragment, { children: [" ", (0, Pt.jsx)("button", { type: "button", disabled: e6.retryDisabled, onClick: () => {
    e6.retry();
  }, children: t.retry })] })] }), (0, Pt.jsx)("p", { className: "file-visually-hidden", role: "status", children: e6.sent ? t.sentToInstinct : "" })] }) : null;
}
function n3(e6, t = kb(void 0)) {
  return e6.badge ?? (e6.pick ? t.myPick : void 0);
}
function i3({ selection: e6 }) {
  let t = he();
  return e6.options.length === 0 ? null : (0, ut.jsxs)("div", { className: "file-variants", children: [e6.options.map((r) => {
    let n = e6.chosen[r.name], i = Object.entries(e6.chosen).filter(([a]) => a !== r.name).map(([, a]) => a).join(", ");
    return (0, ut.jsxs)("fieldset", { className: "file-variant", children: [(0, ut.jsx)("legend", { className: "file-visually-hidden", children: r.name }), (0, ut.jsxs)("span", { className: "file-variant-label", "aria-hidden": "true", children: [r.name, n ? (0, ut.jsx)("b", { children: n }) : (0, ut.jsx)("em", { children: t.choose(r.name) })] }), r === e6.swatches ? (0, ut.jsx)("div", { className: "file-swatches", children: r.values.map(({ value: a, swatch: o }) => {
      let l = e6.soldOut(r.name, a);
      return (0, ut.jsx)("button", { type: "button", className: l ? "file-swatch is-out" : "file-swatch", style: { background: o }, "aria-pressed": a === n, "aria-label": l ? t.valueSoldOut(a, i) : a, title: a, onClick: () => e6.choose(r.name, a) }, a);
    }) }) : (0, ut.jsx)("div", { className: "file-sizes", children: r.values.map(({ value: a }) => {
      let o = e6.soldOut(r.name, a);
      return (0, ut.jsx)(Mn, { className: "file-size", selected: a === n, unavailable: o, "aria-label": o ? t.valueSoldOut(a, "") : void 0, onClick: () => e6.choose(r.name, a), children: a }, a);
    }) })] }, r.name);
  }), e6.stock && (0, ut.jsx)("p", { className: e6.stock.tone ? `file-stock ${e6.stock.tone}` : "file-stock", "aria-live": "polite", children: e6.stock.text })] });
}
function _m({ view: e6, limit: t, label: r = false, choose: n }) {
  let i = e6.swatches;
  if (!i || i.values.length < 2) return null;
  let a = i.values.slice(0, t), o = i.values.length - a.length;
  return (0, ut.jsxs)("div", { className: "file-dots", role: n ? "group" : "img", "aria-label": n ? i.name : `${i.name}: ${i.values.map(({ value: l }) => l).join(", ")}`, children: [a.map(({ value: l, swatch: s }) => {
    let u = l === e6.swatch ? "file-dot is-current" : "file-dot";
    return n ? (0, ut.jsx)("button", { type: "button", className: u, style: { background: s }, "aria-pressed": l === e6.swatch, "aria-label": l, title: l, onClick: () => n(i.name, l) }, l) : (0, ut.jsx)("span", { className: u, style: { background: s } }, l);
  }), o > 0 && (0, ut.jsxs)("span", { className: "file-dots-more", children: ["+", o] }), r && e6.swatch && (0, ut.jsx)("span", { className: "file-dots-label", children: e6.swatch })] });
}
var cb = (e6, t) => Object.entries(t).every(([r, n]) => e6.options[r] === n);
function o3(e6, t = String) {
  let r = e6.filter((n) => n !== void 0);
  return r.length > 0 && r.every((n) => t(n) === t(r[0])) ? r[0] : void 0;
}
var nN = (e6) => e6.map((t) => t.src).join(" ");
var db = (e6) => o3(e6.map((t) => t.photos?.length ? t.photos : void 0), nN);
function iN({ options: e6, swatches: t, chosen: r, unresolved: n, variants: i, variant: a }, o) {
  if (!i.some((c) => c.available !== void 0 || c.low !== void 0)) return;
  if (n.length > 0) return { text: o.chooseToCheckStock(n[0]) };
  if (!a) return;
  let l = e6.map((c) => r[c.name]), s = e6.filter((c) => c !== t).map((c) => r[c.name]), u = (s.length > 0 ? s : l).join(", ");
  if (a.available === false) return { tone: "is-out", text: o.soldOutIn(l.join(", ")) };
  if (a.low !== void 0) return { tone: "is-low", text: o.onlyLeftIn(a.low, u) };
  if (a.available) return { tone: "is-in", text: o.inStockIn(u) };
}
function l3(e6, t, r) {
  let n = e6.options ?? [], i = n.length > 0 ? e6.variants ?? [] : [], a = e6.selection, o = n.find((b) => b.values.length > 0 && b.values.every((k) => k.swatch)), l = n.length === 0 ? a?.options ?? {} : Object.fromEntries(n.flatMap((b) => {
    let k = t[b.name] ?? a?.options[b.name] ?? (b.values.length === 1 ? b.values[0].value : void 0);
    return k !== void 0 && b.values.some((L) => L.value === k) ? [[b.name, k]] : [];
  })), s = n.length === 0 ? a?.unresolvedOptions ?? [] : n.filter((b) => l[b.name] === void 0).map((b) => b.name), u = i.filter((b) => cb(b, l)), c = n.length > 0 && s.length === 0 ? u[0] : void 0, d = o ? l[o.name] : void 0, f = db(u) ?? (o && d !== void 0 ? db(i.filter((b) => b.options[o.name] === d)) : void 0) ?? e6.photos, p = u.filter((b) => b.price !== void 0), v = p.length > 0 && p.every((b) => b.price === p[0].price) ? p[0].price : void 0, y = v !== void 0 && p.every((b) => b.listPrice === p[0].listPrice) ? p[0].listPrice : void 0, g = (b, k) => i.filter((L) => cb(L, { ...l, [b]: k })), m = Object.entries(t).every(([b, k]) => a?.options[b] === k), h = c?.id ?? (m ? a?.variantId : void 0), w = Object.fromEntries(Object.entries(a?.options ?? {}).filter(([b]) => !n.some((k) => k.name === b)));
  return { options: n, swatches: o, swatch: d, chosen: l, unresolved: s, variant: c, photos: f, price: v ?? e6.price, listPrice: y, merchant: e6.merchant && { name: e6.merchant.name, url: o3(u.map((b) => b.url)) ?? e6.merchant.url }, stock: iN({ options: n, swatches: o, chosen: l, unresolved: s, variants: i, variant: c }, r), soldOut: (b, k) => {
    let L = g(b, k);
    return L.length > 0 && L.every((D) => D.available === false);
  }, offered: (b, k) => i.length === 0 || g(b, k).length > 0, selection: n.length === 0 ? a : { ...a?.productId !== void 0 && { productId: a.productId }, ...h !== void 0 && { variantId: h }, options: { ...w, ...l }, unresolvedOptions: s, ...a?.quantity !== void 0 && { quantity: a.quantity } } };
}
function s3(e6) {
  let t = he(), [r, n] = (0, a3.useState)({});
  return e6.map((i) => ({ ...l3(i, r[i.number] ?? {}, t), choose: (a, o) => n((l) => ({ ...l, [i.number]: { ...l[i.number], [a]: o } })) }));
}
function cs(e6) {
  return s3([e6])[0];
}
var fb = (e6) => e6.length > 1 ? `${e6[0]}\u2013${e6[e6.length - 1]}` : e6[0];
function sd(e6) {
  return e6.options.find((t) => t !== e6.swatches);
}
function u3(e6, t) {
  let r = sd(e6);
  if (!r) return;
  let n = r.values.map((o) => o.value).filter((o) => e6.offered(r.name, o)), i = n.filter((o) => !e6.soldOut(r.name, o)), a = n.filter((o) => e6.soldOut(r.name, o));
  if (n.length !== 0) return i.length === 0 ? t.soldOut : a.length === 0 ? fb(i) : i.length === 1 ? t.inStock(i[0]) : `${fb(i)} \xB7 ${t.valuesSoldOut(a)}`;
}
function bd({ product: e6 }) {
  let t = n3(e6, he());
  return (0, ie.jsxs)("span", { className: "file-tags", children: [(0, ie.jsx)("span", { className: e6.pick ? "file-pill is-pick" : "file-pill", children: e6.number }), t && (0, ie.jsx)("span", { className: "file-badge", children: t })] });
}
function aN({ product: e6, photo: t }) {
  let r = he();
  return (0, ie.jsxs)("span", { className: "file-product-photo", children: [t ? (0, ie.jsx)("img", { src: t.src, alt: t.alt, style: kr(t), loading: "lazy" }) : (0, ie.jsx)("span", { className: "file-product-empty", children: r.noPhoto }), (0, ie.jsx)(bd, { product: e6 })] });
}
function Am({ price: e6, listPrice: t }) {
  let r = he();
  return (0, ie.jsxs)(ie.Fragment, { children: [(0, ie.jsx)("bdi", { children: e6 }), t && (0, ie.jsxs)("s", { className: "file-price-was", children: [(0, ie.jsx)("span", { className: "file-visually-hidden", children: r.was }), (0, ie.jsx)("bdi", { children: t })] })] });
}
function Tm({ photos: e6, label: t, onOpen: r }) {
  let n = he(), i = yd(), a = e6.map((o, l) => (0, ie.jsx)("button", { type: "button", className: "file-product-zoom", "aria-label": n.fullScreen(o.alt), onClick: () => r(l), children: (0, ie.jsx)("img", { src: o.src, alt: o.alt, style: kr(o), loading: "lazy" }) }, o.src));
  return e6.length > 1 ? (0, ie.jsx)(b5, { ...i, bleed: true, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: a }) : (0, ie.jsx)("div", { ...i, className: "file-photos is-single", "data-layout": "strip", role: "region", "aria-label": t, children: a });
}
function Fm({ product: e6, view: t, source: r = false }) {
  let n = he(), i = r && t.merchant ? (0, ie.jsx)("span", { className: "file-product-source", children: (0, ie.jsxs)(Dm, { href: t.merchant.url, children: [n.viewAt(t.merchant.name), (0, ie.jsx)(Rm, { size: 14 })] }) }) : null;
  return (0, ie.jsxs)("div", { className: "file-product-copy", children: [(0, ie.jsxs)("div", { className: "file-product-line", children: [(0, ie.jsx)("span", { className: "file-product-name file-hover-underline", children: e6.title }), t.price && (0, ie.jsx)("span", { className: "file-product-price", children: (0, ie.jsx)(Am, { price: t.price, listPrice: t.listPrice }) })] }), (e6.brand || e6.meta) && (0, ie.jsx)("span", { className: "file-product-brand", children: [e6.brand, e6.meta].filter(Boolean).join(" \xB7 ") }), e6.note ? (0, ie.jsxs)("p", { className: "file-product-note", children: [e6.note, i] }) : i && (0, ie.jsx)("p", { className: "file-product-note", children: i })] });
}
function c3({ product: e6, selection: t, action: r }) {
  let n = he(), [i, a] = (0, us.useState)(null), o = t.photos;
  return (0, ie.jsxs)("div", { className: "file-product-detail", children: [(0, ie.jsxs)("div", { className: "file-product-gallery", children: [o.length > 0 ? (0, ie.jsx)(Tm, { photos: o, label: n.photosOf(e6.title), onOpen: a }, o[0].src) : (0, ie.jsx)("span", { className: "file-product-empty", children: n.noPhoto }), (0, ie.jsx)(bd, { product: e6 })] }), (0, ie.jsxs)("div", { className: "file-product-info", children: [(0, ie.jsx)(Fm, { product: e6, view: t, source: true }), (0, ie.jsx)(i3, { selection: t }), e6.details && e6.details.length > 0 && (0, ie.jsx)(wd, { items: e6.details }), e6.merchant && (r === void 0 ? (0, ie.jsx)(oN, { product: e6, selection: t }) : r)] }), i !== null && (0, ie.jsx)(ls, { photos: o, start: i, title: e6.title, detail: t.swatch, onClose: () => a(null) })] });
}
function oN({ product: e6, selection: t }) {
  let r = xd(e6, t);
  return (0, ie.jsx)(ns, { state: r });
}
function lN({ product: e6, action: t }) {
  let r = cs(e6);
  return (0, ie.jsx)(c3, { product: e6, selection: r, action: t });
}
function $m({ product: e6, selection: t, onClose: r, action: n }) {
  let [i, a] = (0, us.useState)(true), o = (0, us.useRef)(null), l = Sm(o, i), s = () => l(() => {
    a(false), r?.();
  });
  return i ? (0, ie.jsxs)("dialog", { ref: o, className: "file-product-modal", "aria-label": e6.title, onCancel: (u) => {
    u.preventDefault(), s();
  }, onClick: (u) => {
    if (u.target !== u.currentTarget) return;
    let c = u.currentTarget.getBoundingClientRect();
    (u.clientX < c.left || u.clientX > c.right || u.clientY < c.top || u.clientY > c.bottom) && s();
  }, children: [(0, ie.jsx)("div", { className: "file-product-modal-header", children: (0, ie.jsx)(gd, { onClick: s }) }), (0, ie.jsx)(c3, { product: e6, selection: t, action: n })] }) : null;
}
function sN({ product: e6, onClose: t, action: r }) {
  let n = cs(e6);
  return (0, ie.jsx)($m, { product: e6, selection: n, onClose: t, action: r });
}
var am = 320;
var d3 = (e6) => e6.detail || !e6.note ? "detail" : "note";
var fo = (e6) => e6[d3(e6)] ?? "";
var fi = (e6) => !!(e6.photo || e6.photos.length > 0 || e6.price || e6.was || e6.store || e6.rating !== void 0 || e6.badge || e6.url);
var f3 = (e6) => e6 && /^https?:/i.test(e6) ? Cm(e6) : void 0;
var hb = (e6) => e6 && A8.test(e6) ? e6 : f3(e6);
var br = (e6) => typeof e6 == "string" && e6.trim() ? e6 : void 0;
var pb = (e6) => typeof e6 == "number" && Number.isFinite(e6) ? e6 : void 0;
function mb(e6, t) {
  if (typeof e6 == "string") {
    let i = hb(e6);
    return i ? { src: i, alt: t } : void 0;
  }
  if (!e6 || typeof e6 != "object") return;
  let r = e6, n = hb(br(r.src));
  if (n) return { src: n, alt: br(r.alt) ?? t, fit: r.fit === "contain" || r.fit === "cover" ? r.fit : void 0, position: br(r.position), background: br(r.background) };
}
var gb = /* @__PURE__ */ new WeakMap();
function uN(e6) {
  let t = gb.get(e6);
  if (t) return t;
  let r = e6, n = br(r.title) ?? "", i = Array.isArray(r.photos) ? r.photos.flatMap((l) => mb(l, n) ?? []) : [], a = mb(r.photo, n), o = { id: e6.id, title: n, detail: br(r.detail), note: br(r.note), done: r.done === true, photo: a, photos: i.length > 0 ? i : a ? [a] : [], price: br(r.price), was: br(r.was), store: br(r.store), rating: pb(r.rating), reviews: pb(r.reviews), badge: br(r.badge), url: br(r.url) };
  return gb.set(e6, o), o;
}
var h3 = 22;
function Ql(e6) {
  if (!e6) return;
  let t = e6.style.height || `${h3}px`, r = e6.style.transition;
  e6.style.transition = "none", e6.style.height = "auto";
  let n = `${e6.scrollHeight}px`;
  e6.style.height = t, e6.getBoundingClientRect(), e6.style.transition = r, e6.style.height = n;
}
function Kc(e6) {
  e6 && (e6.style.height = `${h3}px`);
}
function zm(e6, t, r) {
  (0, de.useEffect)(() => {
    if (!t) return;
    let n = (i) => {
      e6.current?.contains(i.target) || r();
    };
    return document.addEventListener("pointerdown", n), () => document.removeEventListener("pointerdown", n);
  });
}
function cN(e6) {
  let t = typeof window < "u" && !!window.instinctFile, { ready: r, isOwnerUser: n } = sm(), i = !!Pm(e6), a = !t || r && n;
  return { editable: a, addable: a && (!t || i) };
}
function dN({ collection: e6, checks: t = false }) {
  let { editable: r, addable: n } = cN(e6), i = K5(e6), a = (0, de.useMemo)(() => i.map(uN), [i]), o = (0, de.useMemo)(() => X5(e6), [e6]), l = he(), [s, u] = (0, de.useState)(null), [c, d] = (0, de.useState)(false), [f, p] = (0, de.useState)(false), [v, y] = (0, de.useState)(false), g = (0, de.useRef)(false), m = (0, de.useRef)(null), h = s ? a.findIndex((x) => x.id === s.id) : -1;
  (0, de.useEffect)(() => {
    s && !s.lifted && !g.current && (m.current?.getBoundingClientRect(), u({ ...s, lifted: true }));
  }, [s]), (0, de.useEffect)(() => {
    c && (m.current?.getBoundingClientRect(), p(true));
  }, [c]), (0, de.useEffect)(() => {
    s && h === -1 && (g.current = false, u(null));
  }, [s, h]);
  let w = (x) => {
    !s && !c && u({ id: x, lifted: false });
  }, b = (x) => {
    !s || g.current || (g.current = true, fN(m.current?.querySelector(`[data-live-id="${CSS.escape(s.id)}"]`)), u({ ...s, lifted: false }), setTimeout(() => {
      x?.(), g.current = false, u(null);
    }, am));
  }, k = !!s?.lifted, L = c && f, D = (x) => t ? (0, z.jsx)(wN, { done: !!x.done, label: x.title, onToggle: r ? () => o.update(x.id, { done: x.done ? null : true }) : void 0 }) : void 0;
  return (0, z.jsxs)("ul", { ref: m, ...od(e6), className: "file-list", "data-checks": t ? "" : void 0, children: [a.map((x, S) => {
    let N = s?.id === x.id;
    return (0, z.jsx)("li", { ...od(x.id, { mark: "stroke" }), className: "file-list-row", "data-above": k && S < h || L ? "" : void 0, "data-lifted": N && k ? "" : void 0, "data-quiet-line": k && (S === h || S === h + 1) ? "" : void 0, children: N && !fi(x) ? (0, z.jsx)(vb, { item: x, check: D(x), lifted: k, menu: [{ label: l.listDelete, destructive: true, onSelect: () => b(() => o.remove(x.id)) }], onDone: (A) => b(() => hN(o, x, A)) }) : (0, z.jsx)(pN, { item: x, check: D(x), open: N, lifted: N && k, edits: r ? o : void 0, onOpen: r || fi(x) ? () => w(x.id) : void 0, onClose: b }) }, x.id);
  }), n && (0, z.jsx)("li", { className: "file-list-row file-list-add-row", "data-above": L ? "" : void 0, "data-quiet-line": L || k && h === a.length - 1 ? "" : void 0, "data-hidden": s ? "" : void 0, children: c ? (0, z.jsx)(vb, { lifted: f, onAdd: (x) => o.add(x), onDone: (x) => {
    p(false), setTimeout(() => {
      x && o.add(x), d(false), y(!!x);
    }, am);
  } }) : (0, z.jsxs)("button", { type: "button", className: "file-list-add", "data-returning": v ? "" : void 0, disabled: !!s, onClick: () => d(true), children: [(0, z.jsx)(v5, { size: 16 }), (0, z.jsx)("span", { children: l.listAdd })] }) })] });
}
function fN(e6) {
  if (!e6 || e6.getBoundingClientRect().top >= 0) return;
  let t = e6.nextElementSibling ?? e6, r = () => t === e6 ? e6.getBoundingClientRect().bottom : t.getBoundingClientRect().top, n = r(), i = performance.now() + am * 2, a = () => {
    let o = r() - n;
    Math.abs(o) >= 0.5 && window.scrollBy(0, o), performance.now() < i && requestAnimationFrame(a);
  };
  requestAnimationFrame(a);
}
function hN(e6, t, r) {
  if (!r) {
    e6.remove(t.id);
    return;
  }
  r.title === t.title && (r.detail ?? "") === fo(t) || e6.update(t.id, { title: r.title, [d3(t)]: r.detail ?? null });
}
function p3() {
  return (0, z.jsx)("span", { "aria-hidden": "true", className: "file-list-pillow" });
}
function vb({ item: e6, check: t, lifted: r, menu: n, onAdd: i, onDone: a }) {
  let o = he(), l = i !== void 0, [s, u] = (0, de.useState)(e6?.title ?? ""), [c, d] = (0, de.useState)(e6 ? fo(e6) : ""), f = (0, de.useRef)(null), p = (0, de.useRef)(null), v = (0, de.useRef)(null), y = (0, de.useRef)(false), g = (0, de.useRef)(null), m = () => {
    let [D, x] = [s.trim(), c.trim()];
    return D ? { title: D, ...x ? { detail: x } : {} } : x ? { title: x } : null;
  }, h = (D = m()) => {
    y.current || (y.current = true, !e6 && D === null ? g.current = null : e6 && D === null ? g.current = { title: e6.title, detail: fo(e6) } : D && (g.current = { title: D.title, detail: D.detail ?? "" }), Kc(p.current), Kc(v.current), a(D));
  };
  zm(f, true, () => h()), (0, de.useEffect)(() => {
    let D = p.current;
    D.focus(), D.setSelectionRange(D.value.length, D.value.length);
  }, []), (0, de.useEffect)(() => {
    r && (Ql(p.current), Ql(v.current));
  }, [r]);
  let w = (D) => {
    if (D.key === "Escape") D.preventDefault(), e6 ? (u(e6.title), d(fo(e6)), h({ title: e6.title, detail: fo(e6) || void 0 })) : h(null);
    else if (D.key === "Enter" && !D.nativeEvent.isComposing) {
      D.preventDefault();
      let x = m();
      i && x ? (i(x), u(""), d(""), Kc(p.current), Kc(v.current), p.current?.focus()) : h(x);
    }
  }, b = g.current ?? { title: s, detail: c }, k = r || !!b.detail.trim(), L = (D, x, S, N, A) => (0, z.jsx)("textarea", { ref: D, rows: 1, className: x, "data-hidden": !l && !r ? "" : void 0, "aria-label": S, placeholder: S === o.listItem ? o.listAdd : o.listDetail, enterKeyHint: l ? "next" : "done", value: N, onKeyDown: w, onChange: (P) => {
    A(P.target.value), Ql(P.target);
  } });
  return (0, z.jsxs)("div", { ref: f, className: "file-list-editor", "data-lifted": r ? "" : void 0, "data-done": e6?.done ? "" : void 0, children: [(0, z.jsx)(p3, {}), t, l && (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-lead", "data-gone": r || g.current ? "" : void 0, children: [(0, z.jsx)(v5, { size: 16 }), (0, z.jsx)("span", { className: "file-list-lead-check" })] }), (0, z.jsxs)("div", { className: "file-list-fields", children: [!l && (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-ghost", children: [(0, z.jsx)("span", { className: "file-list-title", children: b.title }), b.detail.trim() && (0, z.jsx)("span", { className: "file-list-sub", children: b.detail })] }), L(p, "file-list-field file-list-title", o.listItem, s, u), (0, z.jsx)("div", { className: "file-list-detail", "data-open": k ? "" : void 0, children: (0, z.jsx)("div", { className: "file-list-detail-inner", children: L(v, "file-list-field file-list-sub", o.listDetail, c, d) }) })] }), n && (0, z.jsx)("span", { className: "file-list-fades-in", children: (0, z.jsx)(g3, { entries: n }) })] });
}
function pN({ item: e6, check: t, open: r, lifted: n, edits: i, onOpen: a, onClose: o }) {
  let l = he(), s = (0, de.useRef)(null), u = e6.photos, c = e6.photo ?? u[0], d = e6.note?.trim(), f = fi(e6) && !!(e6.price || e6.was || e6.rating !== void 0), p = fi(e6) ? d || e6.detail : fo(e6) || void 0;
  zm(s, n, () => o()), (0, de.useEffect)(() => {
    if (!n) return;
    let g = (m) => {
      m.key === "Escape" && o();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [n, o]);
  let v = f3(e6.url), y = [...v ? [{ label: l.listOpenLink, href: v }] : [], ...i ? [{ label: l.listDelete, destructive: true, onSelect: () => o(() => i.remove(e6.id)) }] : []];
  return (0, z.jsxs)("div", { ref: s, className: "file-list-card", "data-lifted": n ? "" : void 0, "data-done": e6.done ? "" : void 0, "data-product": fi(e6) ? "" : void 0, children: [(0, z.jsx)(p3, {}), t, (0, z.jsxs)("div", { className: "file-list-stack", children: [(0, z.jsxs)("div", { className: "file-list-summary", "data-card": fi(e6) ? "" : void 0, children: [a && (0, z.jsx)("button", { type: "button", className: "file-list-hit", "aria-label": i ? l.listEdit(e6.title) : e6.title, "aria-expanded": n, onClick: a }), (0, z.jsxs)("span", { className: "file-list-text", children: [(0, z.jsx)("span", { className: "file-list-title file-list-held", children: e6.title }), f ? (0, z.jsxs)("span", { className: "file-list-sub file-list-fades file-list-price-line", children: [e6.price && (0, z.jsx)("span", { className: "file-list-price", children: e6.price }), e6.was && (0, z.jsx)("s", { className: "file-list-was", children: e6.was }), e6.rating !== void 0 && (0, z.jsx)(m3, { rating: e6.rating, reviews: e6.reviews })] }) : p && (0, z.jsx)("span", { className: "file-list-sub file-list-fades", "data-note": d && fi(e6) ? "" : void 0, children: p })] }), c && (0, z.jsx)("img", { className: "file-list-thumb file-list-fades", src: c.src, alt: "", style: kr(c) })] }), fi(e6) && (0, z.jsx)("div", { className: "file-list-reveal", children: (0, z.jsx)("div", { className: "file-list-reveal-inner", children: r && (0, z.jsx)(mN, { item: e6, photo: c, photos: u, link: v, twoLines: f || !!p, menu: y, onNote: i ? (g) => i.update(e6.id, { note: g || null }) : void 0 }) }) })] })] });
}
function mN({ item: e6, photo: t, photos: r, link: n, twoLines: i, menu: a, onNote: o }) {
  let l = he(), [s, u] = (0, de.useState)(e6.note ?? ""), [c, d] = (0, de.useState)(null), f = r, p = (0, de.useRef)(null);
  (0, de.useEffect)(() => Ql(p.current), []);
  let v = e6.store ?? (n ? new URL(n).hostname : void 0), y = n && v ? (0, z.jsxs)("a", { className: "file-list-source", href: n, target: "_blank", rel: "noopener noreferrer", children: [l.viewAt(v), (0, z.jsx)(Rm, { size: 14 })] }) : v && (0, z.jsx)("span", { className: "file-list-source", children: v });
  return (0, z.jsxs)("div", { className: "file-list-details", "data-two-lines": i ? "" : void 0, children: [(0, z.jsx)("div", { className: "file-list-copy", children: (0, z.jsxs)("div", { className: "file-list-body", children: [(0, z.jsxs)("div", { className: "file-list-head", children: [(0, z.jsx)("span", { className: "file-list-title file-list-swap", children: e6.title }), a.length > 0 && (0, z.jsx)("span", { className: "file-list-shows", children: (0, z.jsx)(g3, { entries: a }) })] }), (e6.price || e6.was || e6.rating !== void 0) && (0, z.jsxs)("div", { className: "file-list-group", children: [(e6.price || e6.was) && (0, z.jsxs)("span", { className: "file-list-price-line", children: [e6.price && (0, z.jsx)("span", { className: "file-list-price", children: e6.price }), e6.was && (0, z.jsx)("s", { className: "file-list-was", children: e6.was })] }), e6.rating !== void 0 && (0, z.jsx)("span", { className: "file-list-price-line", children: (0, z.jsx)(m3, { rating: e6.rating, reviews: e6.reviews }) })] }), (0, z.jsxs)("div", { className: "file-list-group file-list-words", children: [e6.detail && (0, z.jsx)("span", { className: "file-list-sub", children: e6.detail }), !o && e6.note && (0, z.jsx)("span", { className: "file-list-sub file-list-note", children: e6.note }), o && (0, z.jsx)("textarea", { ref: p, rows: 1, className: "file-list-field file-list-note", "aria-label": l.listNote, placeholder: l.listNote, enterKeyHint: "done", value: s, onChange: (g) => {
    u(g.target.value), Ql(g.target);
  }, onKeyDown: (g) => {
    g.key === "Enter" && !g.nativeEvent.isComposing && (g.preventDefault(), g.currentTarget.blur());
  }, onBlur: () => {
    s.trim() !== (e6.note ?? "") && o(s.trim());
  } })] }), n && (0, z.jsx)(yN, { item: e6, photo: t, link: n }), y && (0, z.jsx)("div", { className: "file-list-foot", children: y })] }) }), r.length > 0 && (0, z.jsxs)("div", { className: "file-list-photos", children: [(0, z.jsxs)("div", { className: "file-list-strip file-product-gallery", children: [(0, z.jsx)(Tm, { photos: f, label: l.photosOf(e6.title), onOpen: d }), e6.badge && (0, z.jsx)("span", { className: "file-list-badge", children: e6.badge })] }), (0, z.jsx)("div", { className: "file-list-photo-stack", children: f.map((g, m) => (0, z.jsxs)("button", { type: "button", className: "file-list-photo", "aria-label": l.fullScreen(g.alt), onClick: () => d(m), children: [(0, z.jsx)("img", { src: g.src, alt: g.alt, style: kr(g), loading: "lazy" }), m === 0 && e6.badge && (0, z.jsx)("span", { className: "file-list-badge", children: e6.badge })] }, g.src)) })] }), r.length > 1 && (0, z.jsx)(vN, {}), c !== null && (0, z.jsx)(ls, { photos: f, start: c, title: e6.title, onClose: () => d(null) })] });
}
var yb = [0, 1, 2, 3, 4].map((e6) => (0, z.jsx)(G7, { size: 12 }, e6));
function gN(e6, t, r) {
  return { number: 1, title: e6.title, brand: e6.store, meta: e6.detail, price: e6.price, note: e6.note, badge: e6.badge, photos: t ? [t] : [], merchant: r ? { name: e6.store ?? new URL(r).hostname, url: r } : void 0 };
}
function vN() {
  let e6 = he(), t = (0, de.useRef)(null), r = (0, de.useRef)(null), [n, i] = (0, de.useState)(null), a = () => t.current.closest(".file-list-reveal-inner"), o = (s) => {
    let u = s.getBoundingClientRect().top - s.scrollTop;
    return [...s.querySelectorAll(".file-list-photo-stack > .file-list-photo")].map((c) => c.getBoundingClientRect().top - u - 12);
  };
  (0, de.useEffect)(() => {
    let s = a(), u = s.parentElement, c = () => {
      r.current = null;
    }, d = () => {
      r.current !== null && Math.abs(s.scrollTop - r.current) < 2 && c();
      let f = s.scrollHeight - s.clientHeight, p = o(s), v = p[p.length - 1] ?? 0;
      i(f < 2 ? null : { atStart: s.scrollTop < 2, atEnd: s.scrollTop > Math.min(f, v) - 2 });
    };
    d(), s.addEventListener("scroll", d, { passive: true });
    for (let f of ts) s.addEventListener(f, c, { passive: true });
    return s.addEventListener("load", d, true), u.addEventListener("transitionend", d), window.addEventListener("resize", d), () => {
      s.removeEventListener("scroll", d);
      for (let f of ts) s.removeEventListener(f, c);
      s.removeEventListener("load", d, true), u.removeEventListener("transitionend", d), window.removeEventListener("resize", d);
    };
  }, []);
  let l = (s) => {
    let u = a(), c = o(u), d = r.current ?? u.scrollTop, f = s > 0 ? c.find((v) => v > d + 2) : [...c].reverse().find((v) => v < d - 2), p = Math.min(u.scrollHeight - u.clientHeight, Math.max(0, f ?? (s > 0 ? u.scrollHeight : 0)));
    r.current = p, u.scrollTo({ top: p, behavior: "smooth" });
  };
  return (0, z.jsx)("div", { ref: t, className: "file-list-photo-arrows", children: n && (0, z.jsxs)(z.Fragment, { children: [(0, z.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e6.previousPhoto, disabled: n.atStart, onClick: () => l(-1), children: km }), (0, z.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e6.nextPhoto, disabled: n.atEnd, onClick: () => l(1), children: Em })] }) });
}
function yN({ item: e6, photo: t, link: r }) {
  let n = (0, de.useMemo)(() => gN(e6, t, r), [e6, t, r]), i = xd(n, cs(n));
  return (0, z.jsx)("div", { className: "file-list-action", children: (0, z.jsx)(ns, { state: i }) });
}
function m3({ rating: e6, reviews: t }) {
  let { locale: r } = he(), n = `${Math.min(Math.max(e6, 0), 5) / 5 * 100}%`;
  return (0, z.jsxs)("span", { className: "file-list-rating", children: [(0, z.jsx)("span", { children: new Intl.NumberFormat(r, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(e6) }), (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-stars", children: [(0, z.jsx)("span", { className: "file-list-stars-on", style: { width: n }, children: yb }), yb] }), t !== void 0 && (0, z.jsxs)("span", { children: ["(", new Intl.NumberFormat(r, { notation: "compact", maximumFractionDigits: 1 }).format(t).replace(/K$/, "k"), ")"] })] });
}
function wN({ done: e6, label: t, onToggle: r }) {
  return (0, z.jsxs)("button", { type: "button", role: "checkbox", "aria-checked": e6, "aria-label": t, className: "file-list-check", "data-done": e6 ? "" : void 0, disabled: !r, onClick: r, children: [(0, z.jsx)("span", { className: "file-list-check-fill" }), (0, z.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: (0, z.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5", pathLength: 1 }) })] });
}
function g3({ entries: e6 }) {
  let t = he(), [r, n] = (0, de.useState)(false), i = (0, de.useRef)(null);
  return zm(i, r, () => n(false)), (0, z.jsxs)("span", { ref: i, className: "file-list-menu-anchor", children: [(0, z.jsx)("button", { type: "button", className: "file-list-more", "aria-label": t.listMore, "aria-haspopup": "menu", "aria-expanded": r, onClick: () => n(!r), children: (0, z.jsx)(q7, { size: 16 }) }), r && (0, z.jsx)("span", { role: "menu", className: "file-list-menu", onKeyDown: (a) => {
    a.key === "Escape" && n(false);
  }, children: e6.map((a) => a.href ? (0, z.jsx)("a", { role: "menuitem", className: "file-list-menu-item", href: a.href, target: "_blank", rel: "noopener noreferrer", onClick: () => n(false), children: a.label }, a.label) : (0, z.jsx)("button", { type: "button", role: "menuitem", className: "file-list-menu-item", "data-destructive": a.destructive ? "" : void 0, onClick: () => {
    n(false), a.onSelect?.();
  }, children: a.label }, a.label)) })] });
}
function v3({ height: e6 = 16, title: t = "Instinct" }) {
  return (0, om.jsx)("svg", { className: "file-wordmark", width: e6 / 296 * 1230, height: e6, viewBox: "0 0 1230 296", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", role: "img", "aria-label": t, children: (0, om.jsx)("path", { d: "M386.53 78.4102C407.49 78.4102 426.36 83.87 438.9 91.5V123.62C424.14 101.59 408.43 91.2306 386.53 91.2305C360.53 91.2305 349.46 108.18 350.75 126.28C353.68 167.37 463.6 153.9 460.29 236.03C458.6 277.9 415.64 295.49 385.17 295.49C359.06 295.49 338.06 288.11 318.24 271.681V239.38C335.1 263.76 355.25 281.24 385.17 281.24C405.33 281.24 420.46 270.23 420.46 245.48C420.46 196.07 309.18 211.29 313.1 132.12C315.06 92.4701 354.59 78.4102 386.53 78.4102ZM1022.91 79.2197C1051.43 79.2197 1070.08 87.3302 1082.39 101.16C1078.64 118.16 1074.29 123.1 1062.27 133.21C1048.16 107.22 1028.32 93.9902 1010.76 93.9902C974.08 93.9905 951.29 135.77 951.29 179.28C951.29 236.94 988.631 266.82 1029.39 266.82C1052.08 266.82 1074.77 262.5 1092.27 240.88C1078.35 279.27 1049.21 295.49 1017.24 295.49C945.03 295.49 911.33 242.08 911.33 187.29C911.33 132.5 953.65 79.2197 1022.91 79.2197ZM534.97 90.1201L595.771 90.4307C595.19 94.3107 592.31 100.55 587.25 104.05H534.97L533.84 240.19C533.84 262.17 542 273.73 566.68 272.12C582.29 271.1 586.91 268.46 595.61 263.62C588.78 283.38 570.26 295.29 546.57 295.29C522.88 295.29 491.25 287.13 491.25 245.5L491.22 103.49L471.93 103.351L533.36 45.1602H534.97V90.1201ZM1168.79 90.1201L1229.59 90.4307C1229.01 94.3106 1226.13 100.55 1221.07 104.05H1168.79L1167.66 240.19C1167.66 262.17 1175.82 273.73 1200.5 272.12C1216.11 271.1 1220.73 268.46 1229.43 263.62C1222.6 283.38 1204.08 295.29 1180.38 295.29C1156.68 295.29 1125.07 287.13 1125.07 245.5L1125.04 103.49L1105.75 103.351L1167.18 45.1602H1168.79V90.1201ZM75.71 11.79C62.84 28.75 59.5703 42.65 59.5703 81.1797V219.601C59.5703 258.14 62.84 272.061 75.71 289.021V289.41H0V289.021C12.4699 272.091 15.7197 258.13 15.7197 219.601V81.1797C15.7197 42.65 12.47 28.72 0 11.79V11.3906H75.71V11.79ZM154.101 110.76C170.521 97.6098 193.89 78.4102 221.24 78.4102C255.96 78.4102 280.03 99.5301 280.03 143.34V239.021C280.03 266.86 282.25 276.621 291.5 289.021V289.41H226.07V289.021C235.29 276.661 237.12 266.89 237.12 239.021V143.69C237.12 117.37 228.21 101.29 197.97 101.29C174.05 101.29 155.18 118.95 155.18 118.95V239.021C155.18 266.9 157.03 276.621 166.66 289.021V289.41H100.351V289.021C109.601 276.611 111.82 266.86 111.82 239.021V142.69C111.82 120.29 109.22 103.29 101.84 96.5703V95.4902L152.11 78.3301H154.101V110.76ZM669.03 238.7C669.03 266.86 670.711 276.531 680.521 289.021V289.41H614.181V289.021C623.601 276.521 625.66 266.83 625.66 238.7V141.76C625.66 119 622.9 107.461 615.19 100.521V99.3799L666.05 78.3398H668.29L669.03 238.7ZM758.15 110.76C774.57 97.6098 797.94 78.4102 825.29 78.4102C860.01 78.4102 884.08 99.5301 884.08 143.34V239.021C884.08 266.86 886.3 276.621 895.55 289.021V289.41H830.12V289.021C839.34 276.661 841.16 266.89 841.16 239.021V143.69C841.16 117.37 832.26 101.29 802.02 101.29C778.1 101.29 759.229 118.95 759.229 118.95V239.021C759.229 266.9 761.08 276.621 770.71 289.021V289.41H704.4V289.021C713.65 276.611 715.87 266.86 715.87 239.021V142.69C715.87 120.29 713.27 103.29 705.89 96.5703V95.4902L756.16 78.3301H758.15V110.76ZM647.69 0C661.21 0.000145304 673.37 12.0701 673.37 25.96C673.37 39.8499 661.16 51.9295 647.69 51.9297C634.22 51.9297 621.53 39.84 621.53 25.96C621.53 12.07 634.17 0 647.69 0Z" }) });
}
function y3({ ratio: e6 = "portrait", footer: t, lang: r, dir: n = Eb(r), children: i, className: a }) {
  return (0, hi.jsx)(cd.Provider, { value: lm(r), children: (0, hi.jsxs)("div", { className: ["file-image", a].filter(Boolean).join(" "), "data-ratio": e6, lang: r, dir: n, children: [(0, hi.jsx)("div", { className: "file-image-body", children: i }), (0, hi.jsxs)("div", { className: "file-image-footer", children: [(0, hi.jsx)("span", { children: t }), (0, hi.jsx)(v3, { height: 14 })] })] }) });
}
function xN({ product: e6, expandable: t = true, defaultOpen: r = false, kind: n }) {
  let i = he(), [a, o] = (0, kd.useState)(r), l = cs(e6), s = xd(e6, l), u = (0, me.jsxs)(me.Fragment, { children: [(0, me.jsx)(aN, { product: e6, photo: l.photos[0] }), (0, me.jsx)(Fm, { product: { ...e6, note: void 0 }, view: l })] });
  return (0, me.jsxs)("article", { className: `file-product is-${n}`, children: [t ? (0, me.jsx)("button", { type: "button", className: "file-product-toggle", "aria-haspopup": "dialog", "aria-label": i.view(e6.title), onClick: () => o(true), children: u }) : (0, me.jsx)("div", { className: "file-product-preview", children: u }), (0, me.jsx)(_m, { view: l, limit: 5, choose: t ? l.choose : void 0 }), t && (0, me.jsx)(ns, { state: s }), t && a && (0, me.jsx)($m, { product: e6, selection: l, action: (0, me.jsx)(ns, { state: s }), onClose: () => o(false) })] });
}
function bN({ product: e6 }) {
  let t = cs(e6), r = xd(e6, t), [n, i] = (0, kd.useState)(null), a = t.photos;
  return (0, me.jsxs)("article", { className: "file-product is-card", children: [(0, me.jsx)(kN, { product: e6, photos: a, onOpen: i }, a[0]?.src), (0, me.jsxs)("div", { className: "file-product-info", children: [(0, me.jsx)(Fm, { product: e6, view: t, source: true }), (0, me.jsx)(i3, { selection: t }), e6.details && e6.details.length > 0 && (0, me.jsx)(wd, { items: e6.details }), (0, me.jsx)(ns, { state: r })] }), n !== null && (0, me.jsx)(ls, { photos: a, start: n, title: e6.title, detail: t.swatch, onClose: () => i(null) })] });
}
function kN({ product: e6, photos: t, onOpen: r }) {
  let n = he(), [i, a] = (0, kd.useState)(0), o = i === 0 ? t : [t[i], ...t.filter((l, s) => s !== i)];
  return (0, me.jsxs)("div", { className: "file-product-media", children: [t.length > 0 ? (0, me.jsx)(Tm, { photos: o, label: n.photosOf(e6.title), onOpen: (l) => r(t.indexOf(o[l])) }) : (0, me.jsx)("span", { className: "file-product-empty", children: n.noPhoto }), (0, me.jsx)(bd, { product: e6 }), t.length > 1 && (0, me.jsx)("div", { className: "file-product-thumbs", children: t.map((l, s) => (0, me.jsx)("button", { type: "button", className: "file-product-thumb", "aria-label": l.alt, "aria-pressed": s === i, onClick: () => a(s), children: (0, me.jsx)("img", { src: l.src, alt: "", style: kr(l), loading: "lazy" }) }, l.src)) })] });
}
function Om(e6) {
  return (0, me.jsx)(xN, { ...e6, kind: "tile" });
}
function EN({ products: e6, expandable: t = true, children: r }) {
  if (e6 === void 0 && r === void 0) throw new Error("ProductGrid needs products={[...]}, an array of products, or ProductTile children.");
  return (0, me.jsxs)("div", { className: "file-product-grid", children: [e6?.map((n) => (0, me.jsx)(Om, { product: n, expandable: t }, n.number)), r || null] });
}
function RN({ products: e6, label: t, bleed: r = true }) {
  let n = yd();
  return (0, me.jsx)("div", { ...n, className: r ? "file-product-carousel file-bleed" : "file-product-carousel", role: "region", "aria-label": t, tabIndex: 0, children: e6.map((i) => (0, me.jsx)(Om, { product: i }, i.number)) });
}
function SN(e6, t) {
  let r = sd(e6), n = r ? e6.chosen[r.name] : void 0;
  return !r || !n ? u3(e6, t) : e6.soldOut(r.name, n) ? t.valuesSoldOut([n]) : e6.variant?.available ? t.inStock(n) : n;
}
function CN({ ratio: e6 = "portrait", number: t, pick: r = false, title: n, brand: i, price: a, photo: o, options: l, variants: s, selection: u, footer: c, lang: d, dir: f }) {
  let p = lm(d), v = l3({ price: a, photos: o ? [o] : [], options: l, variants: s, selection: u }, {}, p), y = o ?? v.photos[0], g = SN(v, p);
  return (0, Nt.jsxs)(y3, { ratio: e6, footer: c, lang: d, dir: f, className: "file-product-image", children: [(0, Nt.jsxs)("div", { className: "file-product-image-photo", children: [y ? (0, Nt.jsx)("img", { src: y.src, alt: y.alt, style: { ...kr(y), objectFit: "cover" } }) : (0, Nt.jsx)("span", { className: "file-product-empty", children: p.noPhoto }), t !== void 0 && (0, Nt.jsx)("span", { className: r ? "file-product-image-tag is-pick" : "file-product-image-tag", children: t })] }), (0, Nt.jsxs)("div", { className: "file-product-image-copy", children: [i && (0, Nt.jsx)("span", { className: "file-product-brand", children: i }), (0, Nt.jsxs)("div", { className: "file-product-line", children: [(0, Nt.jsx)("span", { className: "file-product-name file-hover-underline", children: n }), v.price && (0, Nt.jsx)("span", { className: "file-product-price", children: (0, Nt.jsx)(Am, { price: v.price, listPrice: v.listPrice }) })] }), (v.swatches || g) && (0, Nt.jsxs)("div", { className: "file-product-image-variant", children: [(0, Nt.jsx)(_m, { view: v, limit: 6, label: true }), g && (0, Nt.jsx)("span", { className: "file-product-image-size", children: g })] })] })] });
}
function DN(e6, t) {
  let r = e6.values.map(({ value: n }) => n);
  return `${r.length} \xB7 ${r.slice(0, 3).join(", ")}${r.length > 3 ? t.andMore(r.length - 3) : ""}`;
}
function NN({ caption: e6, products: t, rows: r }) {
  let n = he(), [i, a] = (0, w3.useState)(null), o = s3(t), l = t.findIndex((p) => p.number === i), s = o.some((p) => p.price), u = o.find((p) => p.swatches)?.swatches, c = o.map(sd).find((p) => p !== void 0), d = [...s ? [{ key: "price", cells: o.map((p) => ({ label: n.price, value: p.price ? (0, Ce.jsx)(Am, { price: p.price, listPrice: p.listPrice }) : "\u2014", className: "file-product-price", quiet: true })) }] : [], ...u ? [{ key: "colors", cells: o.map((p) => ({ label: n.plural((p.swatches ?? u).name), value: p.swatches ? DN(p.swatches, n) : "\u2014" })) }] : [], ...c ? [{ key: "sizes", cells: o.map((p) => {
    let v = sd(p), y = n.plural((v ?? c).name);
    return { label: v && p.swatch ? n.optionIn(y, p.swatch) : y, value: (v && u3(p, n)) ?? "\u2014" };
  }) }] : [], ...r.map((p) => ({ key: `row:${p.label}`, cells: p.values.map((v, y) => ({ label: p.label, value: (0, Ce.jsx)("bdi", { children: v }), className: p.best === y ? "is-best" : void 0 })) }))], f = (p, v) => ({ order: p * (d.length + 1) + v });
  return (0, Ce.jsxs)(Ce.Fragment, { children: [(0, Ce.jsx)("div", { className: "file-table-scroll", role: "region", "aria-label": e6, tabIndex: 0, children: (0, Ce.jsxs)("table", { className: "file-table is-products is-stacking", style: { "--file-table-columns": t.length }, children: [(0, Ce.jsx)("caption", { className: "file-visually-hidden", children: e6 }), (0, Ce.jsx)("thead", { children: (0, Ce.jsx)("tr", { children: t.map((p, v) => {
    let y = o[v].photos[0];
    return (0, Ce.jsxs)("th", { scope: "col", style: f(v, 0), children: [(0, Ce.jsx)("button", { type: "button", className: "file-product-toggle", "aria-haspopup": "dialog", "aria-label": n.view(p.title), onClick: () => a(p.number), children: (0, Ce.jsxs)("span", { className: "file-product-head", children: [(0, Ce.jsxs)("span", { className: "file-product-head-photo", children: [y ? (0, Ce.jsx)("img", { src: y.src, alt: y.alt, style: kr(y), loading: "lazy" }) : (0, Ce.jsx)("span", { className: "file-product-empty", children: n.noPhoto }), (0, Ce.jsx)(bd, { product: p })] }), (0, Ce.jsx)("span", { className: "file-product-name file-hover-underline", children: p.title }), (p.brand || p.meta) && (0, Ce.jsx)("span", { className: "file-product-brand", children: [p.brand, p.meta].filter(Boolean).join(" \xB7 ") })] }) }), (0, Ce.jsx)(_m, { view: o[v], limit: 6, label: true, choose: o[v].choose })] }, p.number);
  }) }) }), (0, Ce.jsx)("tbody", { children: d.map((p, v) => (0, Ce.jsx)("tr", { children: p.cells.map((y, g) => (0, Ce.jsxs)("td", { className: y.className, style: f(g, v + 1), children: [(0, Ce.jsx)("span", { className: y.quiet ? "file-visually-hidden" : "file-cell-label", children: y.label }), y.value] }, g)) }, p.key)) })] }) }), l >= 0 && (0, Ce.jsx)($m, { product: t[l], selection: o[l], onClose: () => a(null) })] });
}
function LN({ children: e6 }) {
  return (0, Lt.jsx)("div", { className: "file-recommendations", children: e6 });
}
function MN({ number: e6, title: t, eyebrow: r, recommended: n = false, photos: i = [], photoCredit: a, links: o, children: l }) {
  let s = he(), u = x3.default.useId();
  return (0, Lt.jsxs)("section", { className: "file-recommendation", "data-recommended": n, "aria-labelledby": u, children: [(0, Lt.jsxs)("header", { className: "file-recommendation-header", children: [(0, Lt.jsxs)("div", { className: "file-recommendation-meta", children: [(0, Lt.jsx)("span", { className: "file-recommendation-number", children: e6 }), r && (0, Lt.jsx)("p", { className: "file-recommendation-eyebrow", children: r }), n && (0, Lt.jsx)("span", { className: "file-recommendation-badge", children: s.recommended })] }), (0, Lt.jsx)("h2", { id: u, className: "file-recommendation-title", children: t })] }), i.length > 0 && (0, Lt.jsxs)("figure", { className: "file-recommendation-photos", children: [(0, Lt.jsx)(Nm, { items: i, label: s.photosOf(t), layout: "strip", bleed: false }), a && (0, Lt.jsx)("figcaption", { className: "file-caption", children: a })] }), (0, Lt.jsx)("div", { className: "file-recommendation-content", children: l }), o && o.length > 0 && (0, Lt.jsx)("footer", { className: "file-recommendation-links", children: o.map((c) => (0, Lt.jsx)(Dm, { href: c.href, children: c.label }, c.href)) })] });
}
var Ed = j(be(), 1);
function PN() {
  let e6 = Ke(), t = En();
  return (0, Im.useEffect)(() => {
    window.instinctFile.route(e6.pathname + e6.search + e6.hash);
  }, [e6]), (0, Im.useEffect)(() => {
    let r = (n) => t(n.detail, { replace: true });
    return window.addEventListener("instinct-route", r), () => window.removeEventListener("instinct-route", r);
  }, [t]), null;
}
function _N({ children: e6 }) {
  return (0, Ed.jsxs)(fc, { initialEntries: [window.instinctFile.initialRoute], children: [(0, Ed.jsx)(PN, {}), e6] });
}

// shim:react-dom/client
var createRoot = mM.createRoot;
var hydrateRoot = mM.hydrateRoot;

// shim:react
var react_default = fM;
var useState = fM.useState;
var useEffect = fM.useEffect;
var useRef = fM.useRef;
var useMemo = fM.useMemo;
var useCallback = fM.useCallback;
var Fragment = fM.Fragment;
var createElement = fM.createElement;

// shim:@instinct/files
var BarChart = b3.BarChart;
var Bullets = b3.Bullets;
var Button = b3.Button;
var ButtonLink = b3.ButtonLink;
var Callout = b3.Callout;
var Caption = b3.Caption;
var ChoiceRow = b3.ChoiceRow;
var CloseButton = b3.CloseButton;
var Closing = b3.Closing;
var CompareColumns = b3.CompareColumns;
var CopyButton = b3.CopyButton;
var DataTable = b3.DataTable;
var DotChart = b3.DotChart;
var Drawer = b3.Drawer;
var DsButton = b3.DsButton;
var DsIconButton = b3.DsIconButton;
var Facts = b3.Facts;
var Figure = b3.Figure;
var FileButton = b3.FileButton;
var FileCard = b3.FileCard;
var FileGround = b3.FileGround;
var FileRouter = b3.FileRouter;
var Group = b3.Group;
var Header = b3.Header;
var Heading = b3.Heading;
var ImageFrame = b3.ImageFrame;
var KeySentence = b3.KeySentence;
var LineChart = b3.LineChart;
var Link = b3.Link;
var List = b3.List;
var LiveRegion = b3.LiveRegion;
var NavLink = b3.NavLink;
var NumberedList = b3.NumberedList;
var Paragraph = b3.Paragraph;
var PhotoCard = b3.PhotoCard;
var PhotoCards = b3.PhotoCards;
var PhotoViewer = b3.PhotoViewer;
var Photos = b3.Photos;
var ProductCard = b3.ProductCard;
var ProductCarousel = b3.ProductCarousel;
var ProductDetail = b3.ProductDetail;
var ProductGrid = b3.ProductGrid;
var ProductImage = b3.ProductImage;
var ProductModal = b3.ProductModal;
var ProductTable = b3.ProductTable;
var ProductTile = b3.ProductTile;
var RangeChart = b3.RangeChart;
var RecommendationCard = b3.RecommendationCard;
var RecommendationGrid = b3.RecommendationGrid;
var Reveal = b3.Reveal;
var Route = b3.Route;
var Routes = b3.Routes;
var Row = b3.Row;
var Rows = b3.Rows;
var Rule = b3.Rule;
var Slider = b3.Slider;
var Sparklines = b3.Sparklines;
var StackedBar = b3.StackedBar;
var StripArrows = b3.StripArrows;
var Table = b3.Table;
var Text = b3.Text;
var TextField = b3.TextField;
var TextLink = b3.TextLink;
var Wordmark = b3.Wordmark;
var liveListEdits = b3.liveListEdits;
var liveTarget = b3.liveTarget;
var productBadge = b3.productBadge;
var stripTakeoverEvents = b3.stripTakeoverEvents;
var useFileContext = b3.useFileContext;
var useLiveDetail = b3.useLiveDetail;
var useLiveItem = b3.useLiveItem;
var useLiveItems = b3.useLiveItems;
var useLiveValue = b3.useLiveValue;
var useLocalState = b3.useLocalState;
var useLocation = b3.useLocation;
var useNavigate = b3.useNavigate;
var useWakeAgent = b3.useWakeAgent;

// ../news-page/src/photos/check.jpg
var check_default = "./fonts/check-KWYXF52L.jpg";

// shim:react/jsx-runtime
var jsx = hM.jsx;
var jsxs = hM.jsxs;
var Fragment2 = hM.Fragment;

// ../news-page/src/App.tsx
var MARKS = {
  primary: { label: "Primary document", meaning: "a regulator, court, government, filing or official statement" },
  two: { label: "Two independent sources", meaning: "outlets that do not share an owner, agreeing on the facts" },
  caveat: { label: "One source, caveat", meaning: "a single report or an official claim, with the gap stated" }
};
var days = [
  {
    short: "Sat 2",
    long: "Saturday 2 January",
    stories: [
      {
        id: "the-us-and-israel-resumed-major-strikes-on-iran-and-iran-fir",
        date: "2 Jan",
        mark: "two",
        headline: "The US and Israel resumed major strikes on Iran, and Iran fired missiles at Israel",
        line: "Trump announced on Friday that the United States had struck Iran in a \"missile, aerial, and drone attack\", and the two countries began what an Israeli official called Operation True Alliance, after months of pressure and diplomacy failed to end the war. Iranian state media reported explosions in Tehran, Isfahan, Mashhad, Qazvin and other cities, and the Israeli military said it hit military commanders, missile launch sites and air defences in central and western Iran. Iran's state broadcaster said it had fired \"the first wave\" of missiles at Israel; sirens sounded across the country and the Israeli military counted about 30 ballistic missiles, with no direct injuries reported. Israeli sources told Axios, Reuters and the Times of Israel that the air force struck Mashhad to try to kill the supreme leader, Mojtaba Khamenei; that is reported and not confirmed.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/iran-us-strikes-explosions-3bc20ac4ffa4604c708d16c3c0dfce1a" },
          { label: "BBC", href: "https://www.bbc.com/news/live/cm9wwgg2vnk9t" },
          { label: "The Guardian", href: "https://www.theguardian.com/world/2027/jan/01/iran-explosions-trump" },
          { label: "Axios", href: "https://www.axios.com/2027/01/01/us-strikes-iran-major-combat" }
        ]
      }
    ]
  },
  {
    short: "Fri 1",
    long: "Friday 1 January",
    stories: [
      {
        id: "the-gurez-avalanche-came-down-on-27-december-and-the-recover",
        date: "1 Jan",
        mark: "two",
        headline: "The Gurez avalanche came down on 27 December, and the recovered toll is 44",
        line: "The avalanche buried part of Gund Gul Sheikh village in the Tulail area of Gurez on the morning of 27 December, but word reached Dawar and Srinagar only on 31 December, four days later, because the area had lost its connectivity. By Friday afternoon 44 bodies had been recovered from the village and 12 people were still missing, and the army reached a second buried village the same day, where 13 bodies were found. On 31 December the science and technology minister, Jitendra Singh, said more than 65 lives had been lost across the disaster; that figure is not a count of bodies recovered at Gund Gul Sheikh, where 28 had been reported on the day the news broke.",
        sources: [
          { label: "The Indian Express", href: "https://indianexpress.com/article/india/gurez-avalanche-17-year-old-boy-umar-rescued-alive-after-five-days-44-bodies-recovered-12-missing-11029501/" },
          { label: "The Tribune", href: "https://www.tribuneindia.com/news/j-k/army-reaches-avalanche-hit-village-in-j-k-rescue-operation-to-gather-pace/" },
          { label: "The Hindu", href: "https://www.thehindu.com/news/national/jammu-and-kashmir/jammu-kashmir-bandipora-gurez-avalanche-death-toll-rescue-operations-weather-today-live-updates-january-1-2027/article71878842.ece" },
          { label: "Hindustan Times", href: "https://www.hindustantimes.com/india-news/jammu-and-kashmir-gurez-avalanche-live-j-k-weather-today-avalanche-death-toll-army-rescue-operation-latest-updates-101798773949733.html" }
        ]
      },
      {
        id: "israeli-strikes-across-gaza-killed-at-least-20-palestinians-",
        date: "1 Jan",
        mark: "two",
        headline: "Israeli strikes across Gaza killed at least 20 Palestinians on New Year's Day",
        line: "Seven members of one family were killed in a strike in Gaza City, health officials said, in a day of attacks that Al Jazeera, the Guardian and CBC all put at 20 dead or more. The Israeli military said its recent strikes had killed five Hamas and Palestinian Islamic Jihad fighters, including a Hamas sniper who took part in the 7 October 2023 attack. In the occupied West Bank, settlers clashed with soldiers the same day.",
        sources: [
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2027/1/1/israeli-attacks-in-gaza-kill-13-including-two-children" },
          { label: "CBC", href: "https://www.cbc.ca/news/world/israeli-strikes-gaza-january-1-9.7478867" },
          { label: "The Guardian", href: "https://www.theguardian.com/world/2027/jan/01/israel-gaza-strikes-west-bank" }
        ]
      },
      {
        id: "britain-made-it-illegal-to-sell-tobacco-to-anyone-born-after",
        date: "1 Jan",
        mark: "two",
        headline: "Britain made it illegal to sell tobacco to anyone born after 2008",
        line: "The Tobacco and Vapes Act 2026 came into force on 1 January, so cigarettes and other tobacco products can no longer be sold to anyone born on or after 1 January 2009. Because the cut-off is fixed to a birth date rather than a minimum age, the cohort ages into a permanent ban. The government says the aim is the country's first smoke-free generation.",
        sources: [
          { label: "The Guardian", href: "https://www.theguardian.com/society/2027/jan/01/uk-new-smoking-tobacco-ban-sales-anyone-born-after-2008" },
          { label: "legislation.gov.uk", href: "https://www.legislation.gov.uk/ukpga/2026/18/section/175" },
          { label: "GOV.UK", href: "https://www.gov.uk/guidance/selling-tobacco-herbal-smoking-products-and-cigarette-papers" }
        ]
      },
      {
        id: "a-chinese-court-declared-evergrande-s-main-property-unit-ban",
        date: "1 Jan",
        mark: "two",
        headline: "A Chinese court declared Evergrande's main property unit bankrupt",
        line: "The Guangzhou Intermediate People's Court declared Hengda Real Estate Group bankrupt on 1 January, after finding that the company could not repay its debts and did not have enough assets to cover its liabilities. Hengda was the core development arm of the Evergrande group, whose default in 2021 opened the crisis in China's property sector. Lianhe Zaobao reported that Country Garden suspended offshore debt payments the same week.",
        sources: [
          { label: "AFP", href: "https://www.afp.com/en/china-court-declares-main-evergrande-property-unit-bankrupt" },
          { label: "Reuters", href: "https://www.investing.com/news/stock-market-news/china-court-declares-evergrandes-main-property-unit-bankrupt-5109618" },
          { label: "Lianhe Zaobao", href: "https://www.zaobao.com.sg/en/news/china/court-declares-hengda-real-estate-bankrupt-country-garden-suspends-offshore-debt-payments" }
        ]
      }
    ]
  },
  {
    short: "Thu 31",
    long: "Thursday 31 December",
    stories: [
      {
        id: "the-year-ends-with-more-wars-than-at-any-time-since-the-seco",
        date: "31 Dec",
        mark: "two",
        headline: "The year ends with more wars than at any time since the Second World War",
        line: "The International Rescue Committee's count, drawn from Uppsala Conflict Data Program figures, finds 65 armed conflicts across 35 countries, more than double the number in 2010, and 13 that passed 1,000 battle deaths in a year, up from four. Eight are fought between states, four times as many as in 2023 and the most since 1945. The wars that ended this decade had run 27 years on average, a decade longer than those that ended in the 2010s.",
        sources: [
          { label: "IRC, 2027 Emergency Watchlist", href: "https://www.rescue.org/sites/default/files/2026-12/Watchlist%202027%20Report_8.pdf" },
          { label: "Uppsala University, on UCDP", href: "https://www.uu.se/en/news/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states" }
        ]
      },
      {
        id: "at-least-65-people-were-killed-when-an-avalanche-buried-a-vi",
        date: "31 Dec",
        mark: "two",
        headline: "At least 65 people were killed when an avalanche buried a village in Kashmir",
        line: "The avalanche came down on GG Sheikh village in the Gurez valley, near the Line of Control, after days of heavy snow. Jitendra Singh, the science and technology minister, told reporters that recovering the bodies had been difficult because of the weather; the chief minister, Omar Abdullah, had said the count would end up around 60 after the deputy chief minister put it at 28 earlier in the day. The Army, the SDRF, the NDRF and an Indian Air Force task force from Kargil are working the site, and helicopters are on standby to bring more teams in. It is the worst single event in a snow week that had already killed more than 20 people across Jammu and Kashmir since Christmas.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/kashmir-avalanche-gurez-village-india-ee2e7bd2c5f334c38507dff66905db9a" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/31/heaviest-snowfall-in-decades-kills-at-least-25-people-in-kashmir" },
          { label: "NDTV", href: "https://www.ndtv.com/india-news/over-60-feared-buried-under-massive-avalanche-in-j-ks-gurez-village-12533983" },
          { label: "The Indian Express", href: "https://indianexpress.com/article/india/gurez-avalanche-bandipora-kashmir-bodies-recovered-toll-fear-11028568/" }
        ]
      },
      {
        id: "trump-is-weighing-fresh-strikes-on-iran-and-tehran-says-it-i",
        date: "31 Dec",
        mark: "two",
        headline: "Trump is weighing fresh strikes on Iran, and Tehran says it is more prepared for war than ever",
        line: "Trump met his national security team at Mar-a-Lago on Wednesday evening to discuss his next move on Iran, and officials say he is weighing whether to resume major combat operations in the coming days; one said he is weighing strikes \"in order to try and get the Iranians back to the negotiating table\" and \"hasn't made a decision yet\". The discussion covered the naval blockade, the Strait of Hormuz and Iranian attacks on tankers. On Thursday Iran's foreign minister, Abbas Araghchi, spoke outside the Shajareh Tayyebeh school in Minab, which was struck on 28 February, called the attack deliberate and a war crime, and said Iran was \"more prepared for war than ever\" and would not bow to threats.",
        sources: [
          { label: "Axios", href: "https://www.axios.com/2026/12/30/trump-iran-meeting-national-security-team" },
          { label: "IRNA", href: "https://www2.irna.ir/en/news/86364534/" },
          { label: "Press TV", href: "https://www.presstv.co.uk/Detail/2026/12/31/784520/araghchi-in-new-year-message-iran-ready-for-war-with-astonishing-capabilities-dont-threaten-it" }
        ]
      },
      {
        id: "unifil-s-mandate-ended-after-48-years-with-the-withdrawal-ru",
        date: "31 Dec",
        mark: "two",
        headline: "UNIFIL's mandate ended after 48 years, with the withdrawal running into 2027",
        line: "Resolution 2844, adopted on 18 December by 13 votes to none with China and Russia abstaining, set the mandate to expire on 31 December 2026, with an orderly and safe withdrawal to follow and liquidation to begin no later than 31 December 2027. During the drawdown the force may still give the Lebanese army demining, engineering and maritime support, report on developments south of the Litani and liaise between the Lebanese and Israeli armies; the resolution says none of that is an extension of the mandate. The Council intends to decide by 31 March 2027 on future multilateral support to Lebanon. UNIFIL was created in 1978 to confirm Israel's withdrawal from the south.",
        sources: [
          { label: "UN Security Council", href: "https://press.un.org/en/2026/sc16549.doc.htm" },
          { label: "UN Peacekeeping", href: "https://peacekeeping.un.org/en/press-releases/security-council-adopts-resolution-2844-2026" }
        ]
      },
      {
        id: "trump-banned-chinese-vehicles-from-the-us-market-until-at-le",
        date: "31 Dec",
        mark: "two",
        headline: "Trump banned Chinese vehicles from the US market until at least 2042",
        line: "The Connected Vehicle Security Act, which Trump signed on Wednesday, bars the import, manufacture and sale of vehicles linked to China, Russia, Iran or North Korea, and of certain connected-vehicle software, for fifteen years. The Commerce Department can extend the ban indefinitely, so 2042 is a floor. Congress passed it on 17 December with bipartisan support after it was held up in the Senate. The stated grounds were national security and jobs, and the legislation notes that China exports almost eight million vehicles a year, nearly twice any other country. Beijing's foreign ministry said Washington had \"violated market economy laws, overstretched the concept of national security and politicised and weaponised\" trade.",
        sources: [
          { label: "Reuters", href: "https://www.investing.com/news/stock-market-news/trump-signs-legislation-to-ban-chinese-cars-through-at-least-2042-5108445" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cr622xg3x9z9o" },
          { label: "AP", href: "https://apnews.com/article/trump-chinese-car-ban-bill-c5a9fdb08871ad61013e6ed2a78d191d" },
          { label: "RTHK, on Mao Ning", href: "https://news.rthk.hk/rthk/en/component/k2/1883531-20261231.htm" }
        ]
      },
      {
        id: "trump-banned-money-transfers-to-somalia-cutting-a-remittance",
        date: "31 Dec",
        mark: "primary",
        headline: "Trump banned money transfers to Somalia, cutting a remittance lifeline",
        line: "The executive order, signed on Wednesday, prohibits money transfers to Somalia \"from or through the United States, or from a U.S. person, wherever located\", and extends two earlier national emergencies on al-Shabaab financing. The White House says Somalia receives over $3 billion a year in family remittances which are \"routinely intercepted\" by al-Shabaab, without offering evidence; Trump announced it on 27 December saying the money \"routinely winds up in the hands of criminals, terrorists and radical jihadists\". Somalia received $3.13 billion in remittances in 2025, nearly a quarter of its GDP, and the American share of that has not been established. Somalia's foreign ministry objected before the signing, warning of an \"immediate burden\" on vulnerable households.",
        sources: [
          { label: "The White House", href: "https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-protects-u-s-national-security-by-ending-money-transfers-to-somalia/" },
          { label: "AP", href: "https://apnews.com/article/somalia-us-trump-remittances-ban-555601483c7cddf8cc8d742a45481e1d" },
          { label: "The Hill", href: "https://thehill.com/homenews/administration/6308623-somalia-objects-trump-remittance-ban/" }
        ]
      },
      {
        id: "trump-raised-tariffs-on-canadian-vehicles-and-parts-to-35-pe",
        date: "31 Dec",
        mark: "primary",
        headline: "Trump raised tariffs on Canadian vehicles and parts to 35 per cent",
        line: "The proclamation, signed on 31 December, lifts tariffs on Canadian passenger vehicles and core auto parts from 25 to 35 per cent. For vehicles and parts that qualify under the USMCA the higher duty applies only to the value of the non-American content, and the duty takes effect a week after the Commerce Department publishes a Federal Register notice. The stated reason is Canada's own tariffs on American goods since March 2025. A separate 15 per cent tariff on refined copper was announced the day before.",
        sources: [
          { label: "The White House", href: "https://www.whitehouse.gov/presidential-actions/2026/12/strengthening-actions-taken-to-adjust-imports-of-automobiles-and-their-parts-into-the-united-states/" },
          { label: "AP", href: "https://apnews.com/article/trump-autos-canada-tariffs-19cc3ebc5afa68049d39ff267957380b" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cxr556j571y1o" },
          { label: "The Globe and Mail", href: "https://www.theglobeandmail.com/world/us-politics/article-trump-imposes-15-per-cent-tariff-on-another-copper-category/" }
        ]
      },
      {
        id: "virginia-declared-a-cyber-emergency-the-fifth-state-to-do-so",
        date: "31 Dec",
        mark: "primary",
        headline: "Virginia declared a cyber emergency, the fifth state to do so in December",
        line: "Governor Abigail Spanberger signed Executive Order 27 on 31 December, declaring a state of emergency for 45 days, activating the Virginia Emergency Support Team and National Guard cyber teams, authorising emergency procurement and funding, and routing all state-agency incidents through the Commonwealth's Cyber Center. The agencies attacked over Christmas were the Department of Social Services and the Department of Wildlife Resources. The order cites artificial intelligence as accelerating the attacks, and says global incident-response providers have seen a 3,000 per cent rise in calls since 1 December. Axios counts Virginia as the fifth state to invoke emergency powers this month, after Maryland, and AP reports attacks on unemployment or payment systems in more than a dozen states.",
        sources: [
          { label: "Governor of Virginia", href: "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html" },
          { label: "Axios", href: "https://www.axios.com/2026/12/31/ai-hacking-cyber-emergency-states-virginia" },
          { label: "AP", href: "https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-f1b7a062c2e6266ad4f1fb999c92f292" },
          { label: "The Hill", href: "https://thehill.com/policy/technology/6310606-ai-states-of-emergency-cyberattacks-virginia-wyoming-kansas/" }
        ]
      }
    ]
  },
  {
    short: "Wed 30",
    long: "Wednesday 30 December",
    stories: [
      {
        id: "washington-says-it-is-negotiating-with-havana-and-havana-say",
        date: "30 Dec",
        mark: "two",
        headline: "Washington says it is negotiating with Havana, and Havana says there is no negotiation",
        line: "Trump said Rubio had delivered the US terms to Cuban officials and was speaking to them \"on a daily basis, an hourly basis\", that the talks were \"extremely good\", and that patience with the Cuban dictatorship was not unlimited; he has also called the strike \"phase 1\" and said \"phase 1 is not the end\". Cuba's deputy foreign minister, Carlos de Cossio, answered on Wednesday that there had been communication between the two sides, \"as there always has been and as is natural\", but that Cuba is not engaged in a \"negotiation or structured dialogue\".",
        sources: [
          { label: "ABC News", href: "https://abcnews.com/International/live-updates/cuba-strike-live-updates-trump-us-targeted-cuban/?id=139205514" },
          { label: "Reuters", href: "https://www.reuters.com/3fec1b0a85a0/legal/government/trump-faces-mounting-questions-over-cuba-strikes-us-weighs-next-steps-2026-12-29/" },
          { label: "The Independent", href: "https://www.independent.co.uk/news/world/americas/us-cuba-trump-strikes-live-updates-attack-havana-b3109899.html" },
          { label: "CNBC", href: "https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html" }
        ]
      },
      {
        id: "russia-and-ukraine-swapped-350-prisoners-each-then-began-the",
        date: "30 Dec",
        mark: "two",
        headline: "Russia and Ukraine swapped 350 prisoners each, then began their second holiday truce",
        line: "The exchange took place in Belarus, brokered with American and Emirati help, and another is tentatively planned for 7 January. The 48-hour ceasefire began at 2100 GMT, the second of three US-brokered holiday truces, with US European Command running a monitoring channel and no immediate reports of violations. Hours before it began, Russia hit Ukraine with what Zelensky called a massive missile and drone attack, cutting power to seven of Kyiv's ten districts, while Russian officials said a Ukrainian drone attack on Lgov in the Kursk region killed at least 10 people. Trump said he had spoken to Putin and had \"a strong feeling\" he wants to end the war.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/russia-ukraine-war-attack-prisoner-swap-ceasefire-d0b8232d8d353420dae9849ba5166116" },
          { label: "The Guardian", href: "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia" },
          { label: "ABC News", href: "https://abcnews.com/Politics/trump-touts-us-brokered-russia-ukraine-prisoner-swap/story?id=139236391" },
          { label: "DW", href: "https://www.dw.com/en/ukraine-war-new-year-ceasefire-begins/live-80321708" }
        ]
      },
      {
        id: "a-hacker-stole-code-for-two-gemini-models-and-alphabet-discl",
        date: "30 Dec",
        mark: "primary",
        headline: "A hacker stole code for two Gemini models, and Alphabet disclosed it to regulators",
        line: "In a filing under Item 1.05, Alphabet said that on 24 and 25 December Google suffered an intrusion into a standalone cloud testing environment hosting Gemini models, and that the attacker exploited a vulnerability involving an employee credential to obtain copies of code from Gemini 4 Hydrogen and Gemini 4 Carbon. Google said it blocked the access, saw no signs of model tampering, insider involvement or access to customer, user or training data, and had no indication other models were reached. Reuters quoted experts calling it the first disclosed theft of AI technology from a major Silicon Valley firm, and the FT reported the FBI is investigating.",
        sources: [
          { label: "Alphabet, Form 8-K", href: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm" },
          { label: "Reuters, via NBC News", href: "https://www.nbcnews.com/tech/tech-news/google-says-hacker-stole-code-two-gemini-ai-models-data-breach-rcna616960" },
          { label: "The Verge", href: "https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi" }
        ]
      },
      {
        id: "seoul-says-north-korea-stole-a-record-7-billion-in-crypto-th",
        date: "30 Dec",
        mark: "two",
        headline: "Seoul says North Korea stole a record $7 billion in crypto this year",
        line: "South Korea's intelligence service said the North hacked overseas virtual asset firms to take about $7 billion in 2026, a record, including October's Binance heist in which about $6.3 billion was stolen. The agency said the money is used to obtain foreign currency under sanctions, and warned of AI-driven attacks next year.",
        sources: [
          { label: "AFP", href: "https://www.afp.com/en/north-korea-stole-record-7-billion-cryptocurrency-2026-seoul" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/30/north-korea-stole-record-7bn-in-crypto-in-2026-seoul-spy-agency-says" }
        ]
      },
      {
        id: "the-eu-s-deforestation-rules-finally-applied-two-years-late",
        date: "30 Dec",
        mark: "two",
        headline: "The EU's deforestation rules finally applied, two years late",
        line: "Regulation (EU) 2023/1115 now requires companies placing or exporting the covered commodities in the EU to show they were not produced on land deforested after 31 December 2020, with large and medium-sized firms covered first and smaller ones given longer. It covers cattle, cocoa, coffee, palm oil, rubber, soya and wood, and their derived products, and its implementation had been delayed for two years.",
        sources: [
          { label: "European Commission", href: "https://trade.ec.europa.eu/access-to-markets/en/news/eudr-regulation-takes-effect-30-december-2026" },
          { label: "Euronews", href: "https://www.euronews.com/2026/12/30/eu-anti-deforestation-rules-kick-in-after-years-of-resistance" },
          { label: "Mongabay", href: "https://news.mongabay.com/short-article/2026/12/eu-antideforestation-law-goes-into-effect-finally/" }
        ]
      },
      {
        id: "india-set-up-its-delimitation-commission-with-two-years-to-r",
        date: "30 Dec",
        mark: "two",
        headline: "India set up its Delimitation Commission with two years to redraw the seats",
        line: "The Ministry of Law and Justice constituted the commission by notification on Wednesday night under section 3 of the Delimitation Act, 2026, with the retired Supreme Court judge Satish Chandra Sharma as chairperson and the chief election commissioner, Gyanesh Kumar, and the state election commissioners as ex officio members. It has two years from publication to redraw parliamentary and assembly constituencies, a process tied to the 33 per cent reservation for women. Five MPs and five MLAs from each state may be associate members, without the right to vote or to sign its decisions. The Opposition has demanded Gyanesh Kumar's removal and moved an impeachment motion against him.",
        sources: [
          { label: "The Indian Express", href: "https://indianexpress.com/article/india/delimitation-commission-panel-satish-chandra-sharma-head-gyanesh-kumar-member-women-reservation-11027569/" },
          { label: "The Hindu", href: "https://www.thehindu.com/news/national/centre-forms-delimitation-commission-former-sc-judge-satish-chandra-sharma-to-chair-cec-gyanesh-is-kumar-ex-officio-member/article71874093.ece" },
          { label: "LiveLaw", href: "https://www.livelaw.in/amp/top-stories/centre-appoints-ex-sc-judge-satish-chandra-sharma-as-chairperson-of-delimitation-commission-564443" }
        ]
      }
    ]
  },
  {
    short: "Tue 29",
    long: "Tuesday 29 December",
    stories: [
      {
        id: "the-drone-photographs-behind-the-cuba-strike-drew-scepticism",
        date: "29 Dec",
        mark: "two",
        headline: "The drone photographs behind the Cuba strike drew scepticism, and Havana denies any talks",
        line: "Seven military technology researchers told NBC the images the administration published as evidence of the threat show crude drones with limited payloads; experts pointed to exposed wires, uneven seams and crudely attached commercial parts, and the Stimson Center's Kelly Grieco called the work \"much more improvised, hobbyist\". At least one appears to be a Chinese Skywalker X8, a foam hobbyist airframe sold online. Trump also said he had \"proof probably two months ago\", four days after telling NBC \"we don't know if they are making weapons or anything\". In Havana, Diaz-Canel told a rally that \"it is false that Cuba has sought dialogue with the US following the aggression\", and that Washington is trying to drag Americans into \"a new, unjustified war\".",
        sources: [
          { label: "NBC News", href: "https://www.nbcnews.com/tech/security/trump-photos-cuba-drone-administration-rcna616742" },
          { label: "AP", href: "https://apnews.com/article/cuba-drones-military-pentagon-trump-73cf69a21ae3bad1cfb95375d74a3c40" },
          { label: "Reuters", href: "https://www.reuters.com/3fec1b0a85a0/world/americas/us-prepared-cuba-retaliation-that-never-came-2026-12-28/" },
          { label: "Bloomberg, via Business Standard", href: "https://www.business-standard.com/world-news/cuban-president-rejects-claims-of-us-talks-warns-of-being-dragged-into-war-126122900089_1.html" }
        ]
      },
      {
        id: "sudan-declared-ethiopia-an-aggressor-state-and-the-un-warned",
        date: "29 Dec",
        mark: "two",
        headline: "Sudan declared Ethiopia an aggressor state, and the UN warned of a widening regional war",
        line: "Sudan recalled its ambassador to Ethiopia for consultations on Sunday, and its Security and Defence Council said it had evidence that Ethiopia was allowing the Rapid Support Forces to launch cross-border attacks. Guterres called for an immediate end to hostilities and warned against the conflict widening; his humanitarian chief, Tom Fletcher, reported \"alarming\" accounts of civilian casualties and said more than 55,000 refugees and 150,000 displaced people already in Gedaref were at risk, with the response \"already stretched to breaking point\". The IOM counted 4,975 people fleeing Gallabat on Friday alone. Ethiopia denies backing the RSF, and its foreign ministry has called for a ceasefire.",
        sources: [
          { label: "UN Secretary-General", href: "https://press.un.org/en/2026/sgsm23423.doc.htm" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cqkggny12j9ro" },
          { label: "Radio Tamazuj", href: "https://www.radiotamazuj.org/en/news/article/uns-guterres-concerned-about-escalation-of-fighting-in-sudans-gedaref" }
        ]
      },
      {
        id: "putin-called-the-finland-incursion-an-accident-and-raised-th",
        date: "29 Dec",
        mark: "two",
        headline: "Putin called the Finland incursion an accident, and raised the warhead it could have carried",
        line: "Finnish fighters shot down a Russian Kh-101 over Pyhajarvi on 23 December, and Finland's own investigation identified it. Putin then told Russian media the flight had been \"unintentional\", caused by a technical malfunction, and that Russia had ordered the missile destroyed but its military had no time, saying a shoot-down over Finland would have \"probably led to even more severe consequences\". He noted the Kh-101 can be equipped with a \"special warhead\", an apparent reference to its dual use, while saying this one carried a high-explosive one. Finland's government said there were \"so far no grounds to assume that the act was intentionally directed at Finland\"; analysts and European diplomats told CNN they read the flight path as another warning to NATO.",
        sources: [
          { label: "Finnish Government", href: "https://valtioneuvosto.fi/en/-/president-and-ministerial-committee-on-foreign-and-security-policy-discuss-the-territorial-violation-on-23-december-2026" },
          { label: "CNN", href: "https://edition.cnn.com/2026/12/29/europe/putin-finland-missile-response-intl" },
          { label: "TASS", href: "https://tass.com/politics/2242457" },
          { label: "AP", href: "https://apnews.com/article/russia-finland-putin-missile-0a3806f570d0c4b0e739ba77d751c082" }
        ]
      },
      {
        id: "northern-cyprus-got-its-first-government-in-favour-of-reunif",
        date: "29 Dec",
        mark: "two",
        headline: "Northern Cyprus got its first government in favour of reunification since 2019",
        line: "Sila Usar Incirli took office as prime minister on Tuesday at the head of a coalition between the Republican Turkish Party and the Communal Democracy Party. It is the first administration in the north to support reunifying the divided island since 2019, and it takes over from one that had argued for a two-state settlement instead.",
        sources: [
          { label: "Cyprus Mail", href: "https://cyprus-mail.com/2026/12/29/incirli-ctp-tdp-take-over-turkish-cypriot-administration" },
          { label: "Neos Kosmos", href: "https://neoskosmos.com/en/2026/12/30/news/north-cyprus-new-pro-reunification-govt-takes-office/" }
        ]
      },
      {
        id: "mongolia-enthroned-an-11-year-old-as-its-highest-buddhist-le",
        date: "29 Dec",
        mark: "two",
        headline: "Mongolia enthroned an 11-year-old as its highest Buddhist leader, and China objected",
        line: "The boy, born in the United States, was installed as the 10th Jebtsundamba Khutuktu, known in Mongolia as the Bogd, on the Lion Throne at Gandantegchinlen Monastery in Ulaanbaatar on Tuesday. China's government responded by calling on Mongolia to oppose the influence of the Dalai Lama in the country. Beijing has long asserted a right to approve Tibetan Buddhist reincarnations, so the ceremony sets the rivalry between Ulaanbaatar and Beijing over the faith on display.",
        sources: [
          { label: "AFP", href: "https://www.afp.com/en/mongolia-enthrones-boy-buddhist-leader-risking-china-ire" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cm0rrz0pxwe2o" }
        ]
      },
      {
        id: "south-korea-will-end-the-year-having-sent-no-child-abroad-fo",
        date: "29 Dec",
        mark: "two",
        headline: "South Korea will end the year having sent no child abroad for adoption",
        line: "No foreign adoption by nonrelatives has been approved since July 2025, and the health ministry expects 2026 to close with none, the first year without one in seven decades; a single relative placement was approved this year. The government took over adoption services from private agencies in July 2025 and ratified the Hague adoption convention, after a programme tarnished by fraud and wrongful family separations.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/south-korea-zero-foreign-adoptions-2026-6ea4ff36fab4b5eb8ced24c257332156" },
          { label: "Maeil Business Newspaper", href: "https://www.mk.co.kr/en/society/12245221" }
        ]
      },
      {
        id: "ivory-coast-began-sending-750-soldiers-to-haiti-to-help-figh",
        date: "29 Dec",
        mark: "two",
        headline: "Ivory Coast began sending 750 soldiers to Haiti to help fight the gangs",
        line: "The first elements of the contingent left for Port-au-Prince on Tuesday to join the international Gang Suppression Force, the state-run newspaper Fraternite Matin reported, making it the first Ivorian military deployment outside Africa. The force has been operating alongside Haitian police since April.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/ivory-coast-haiti-gangs-troops-db64904c025e76453ff85682055864d6" },
          { label: "Le Monde", href: "https://www.lemonde.fr/en/le-monde-africa/article/2026/12/30/cote-d-ivoire-sends-troops-to-fight-gangs-in-haiti_6815932_124.html" }
        ]
      },
      {
        id: "britain-and-france-declined-to-back-the-cuba-strikes-at-the-",
        date: "29 Dec",
        mark: "two",
        headline: "Britain and France declined to back the Cuba strikes at the Security Council",
        line: "At an emergency meeting on Tuesday two NATO allies broke with Washington: Britain and France declined to support the bombing, Germany also questioned its legality, the American ambassador, Mike Waltz, defended the action, and Guterres urged restraint. The same day, two US officials told Reuters that American spy agencies had focused on Cuba's drone programme and its overseas procurement, but that the findings did not indicate Cuba had the capability to launch a drone attack on the United States and suggested its drone technology was outdated. Congressional Democrats said they would move a war powers resolution to bar hostilities.",
        sources: [
          { label: "Reuters", href: "https://www.reuters.com/3fec1b0a85a0/legal/government/trump-faces-mounting-questions-over-cuba-strikes-us-weighs-next-steps-2026-12-29/" },
          { label: "NBC News", href: "https://www.nbcnews.com/world/latin-america/live-blog/live-updates-trump-cuba-attack-scrutiny-congress-world-havana-strikes-rcna616873" }
        ]
      }
    ]
  },
  {
    short: "Mon 28",
    long: "Monday 28 December",
    stories: [
      {
        id: "the-us-struck-havana-under-a-renewed-monroe-doctrine-and-cub",
        date: "28 Dec",
        mark: "two",
        headline: "The US struck Havana under a \"renewed\" Monroe Doctrine, and Cuba cut diplomatic ties",
        line: "Four F-35s hit a military facility and the naval shipyard in Havana's port before dawn; Trump said the strike destroyed the drone and missile programme he called a direct threat, and no US official has publicly shown it existed. Foreign Minister Bruno Rodriguez declared a rupture in relations, ordered US diplomats out, suspended deportation flights and called the attack \"limited but entirely unjustified\"; Cuba reported one person injured. Trump put the strike under \"our renewed and strengthened Monroe Doctrine\", said it covers \"not only Cuba, but other places\", gave Havana \"a short period of time\" to talk without setting a deadline, and warned retaliation would bring \"a crippling, devastating, and overwhelming attack\". It is the eighth country US forces have struck since January 2025, and four days earlier he told NBC: \"We don't know if they are making weapons or anything.\"",
        sources: [
          { label: "AP", href: "https://apnews.com/article/cuba-us-attack-31f06da8fbbb543007301cf1b18bf8d1" },
          { label: "Washington Post", href: "https://www.washingtonpost.com/national-security/2026/12/28/live-updates-us-strikes-cuban-drone-missile-sites-trump-says/" },
          { label: "Reuters, via CNA", href: "https://www.channelnewsasia.com/world/cuba-rejects-united-states-military-strikes-respond-6739606" },
          { label: "Turkiye Today", href: "https://www.turkiyetoday.com/world/trump-frames-cuba-strike-as-western-hemisphere-doctrine-rubio-urges-new-leadership-3235448" }
        ]
      },
      {
        id: "after-the-gang-of-8-briefing-schumer-said-the-white-house-of",
        date: "28 Dec",
        mark: "two",
        headline: "After the Gang of 8 briefing, Schumer said the White House offered no evidence of an imminent threat",
        line: "Rubio briefed the senior congressional leaders and the intelligence committees on Monday afternoon. Schumer, after an hour-long call, said \"no one from the Trump Administration could point to a shred of any direct or imminent threat to the US or our interests\", and that they could not explain why Congress was not consulted; he and Jeffries called the strikes \"reckless military adventurism\". Warner, the incoming Senate intelligence chairman, said \"I have seen no intelligence indicating that Cuba posed an imminent threat to the United States\", and has commitments from the director of national intelligence and the CIA director to testify in a classified session next week. Democrats take the Senate majority in days and say they will move to restrain further action.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/congress-cuba-democrats-push-back-da87cb60597ba79caf5ae149faf7d02a" },
          { label: "Sen. Mark Warner", href: "https://www.warner.senate.gov/newsroom/press-releases/incoming-senate-intel-chairman-warner-statement-on-cuba-strikes/" },
          { label: "Politico", href: "https://www.politico.com/live-updates/2026/12/28/congress/rubio-briefs-gang-of-8-01228813" }
        ]
      },
      {
        id: "oil-jumped-on-the-cuba-strike-then-settled-lower-as-traders-",
        date: "28 Dec",
        mark: "two",
        headline: "Oil jumped on the Cuba strike, then settled lower as traders weighed a US-Iran opening",
        line: "Brent and WTI rose after the strike before turning down, and Brent settled at $90.15 a barrel, about 0.7% lower, as investors weighed the chance of a diplomatic breakthrough with Iran and more attacks on oil assets in the Middle East. Analysts said Cuba's negligible domestic production meant the strike itself was unlikely to disturb global supply, and that Middle East risk remains the main driver of the price.",
        sources: [
          { label: "CNBC", href: "https://www.cnbc.com/2026/12/28/oil-futures-stabilize-after-spike-following-us-strike-on-cuba.html" },
          { label: "Reuters, via The Business Times", href: "https://www.businesstimes.com.sg/companies-markets/oil-prices-settle-lower-shaking-us-strike-cuba" }
        ]
      },
      {
        id: "putin-said-a-russian-cruise-missile-entered-finland-by-accid",
        date: "28 Dec",
        mark: "two",
        headline: "Putin said a Russian cruise missile entered Finland by accident and accepted Moscow's responsibility",
        line: "Finland shot the missile down on 23 December, and its Border Guard identified it at the impact site in Pyhajarvi as a Russian Kh-101. Putin initiated a call with President Alexander Stubb on Monday and said the missile left its assigned route through a \"technical malfunction\", that Russia is investigating and will do everything to prevent a repeat, and that Moscow understands the responsibility and seriousness of the incident. Stubb demanded a full account, and Finland's investigation continues.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/russia-finland-putin-missile-0a3806f570d0c4b0e739ba77d751c082" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/c9m223jg817po" },
          { label: "Washington Post", href: "https://www.washingtonpost.com/world/2026/12/28/putin-tells-finlands-president-malfunction-sent-missile-into-finnish-territory/" }
        ]
      },
      {
        id: "saddam-haftar-was-sworn-in-to-command-eastern-libya-s-army-s",
        date: "28 Dec",
        mark: "two",
        headline: "Saddam Haftar was sworn in to command eastern Libya's army, succeeding his father",
        line: "Lieutenant General Saddam Haftar took the oath before the House of Representatives in Benghazi on Monday, after the parliament appointed him commander-in-chief of the Libyan National Army in place of Field Marshal Khalifa Haftar. The speaker, Al-Salheen Abdel-Nabi, called the post a national responsibility and pressed for a unified military. The transfer consolidates the family's hold on the east while Libya's political and military split continues.",
        sources: [
          { label: "Al Jazeera", href: "https://www.aljazeera.net/news/2026/12/28/%d8%b5%d8%af%d8%a7%d9%85-%d8%ad%d9%81%d8%aa%d8%b1-%d9%8a%d8%a4%d8%af%d9%8a-%d8%a7%d9%84%d9%8a%d9%85%d9%8a%d9%86-%d9%82%d8%a7%d8%a6%d8%af%d8%a7-%d8%b9%d8%a7%d9%85%d8%a7-%d9%84%d9%82%d9%88%d8%a7%d8%aa" },
          { label: "AFP, via Arab News", href: "https://www.arabnews.com/middle-east/new-commander-in-chief-of-eastern-libyas-army-sworn-in-3018078" },
          { label: "Libyan News Agency", href: "https://lana.gov.ly/post.php?id=373139&lang=ar" }
        ]
      },
      {
        id: "bangladesh-turned-sheikh-hasina-away-at-the-border-and-she-s",
        date: "28 Dec",
        mark: "two",
        headline: "Bangladesh turned Sheikh Hasina away at the border, and she said she will try again",
        line: "Hasina, 79, has lived in exile in India since the uprising that removed her in August 2024, and faces a death sentence in Bangladesh. On Monday she appeared at the Petrapole crossing in West Bengal, her first public appearance in more than two years, and was not allowed through: \"Why can I not be allowed to enter my own country?\" She said she would go back to New Delhi and announce a new date for her return. India said she had acted on her own, and that \"legitimate precautions\" were taken for her security, drawing a distinction between Bangladesh's extradition request and a voluntary return.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/bangladesh-sheikh-hasina-return-india-0792fda17e9416a24e32b97669751553" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/28/sheikh-hasina-denied-entry-into-bangladesh-in-first-attempt-since-2024-exile" },
          { label: "The Hindu", href: "https://www.thehindu.com/news/national/sheikh-hasina-returns-to-bangladesh-border-petrapole-december-28-2026/article71864186.ece" }
        ]
      },
      {
        id: "japan-hanged-two-men-including-the-killer-of-19-people-at-a-",
        date: "28 Dec",
        mark: "two",
        headline: "Japan hanged two men, including the killer of 19 people at a care home in Sagamihara",
        line: "Satoshi Uematsu, 36, was executed on Monday for the 2016 knife attack at the Yamayuri-en centre for people with disabilities near Tokyo, where 19 were killed and 26 injured, the deadliest mass attack in postwar Japan. The second man had been convicted of a murder during a robbery in 1992. Justice Minister Takashi Yamashita said Uematsu's crime was \"a grave crime that shook society\". Japan carries out executions by hanging and announces them only after they have happened.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/japan-execution-uematsu-65c75528a514399b8cda1f1f2468a556" },
          { label: "Kyodo News", href: "https://english.kyodonews.net/articles/-/95747" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cv5yyewknr3go" }
        ]
      }
    ]
  },
  {
    short: "Sun 27",
    long: "Sunday 27 December",
    stories: [
      {
        id: "serbia-s-student-backed-candidate-radomir-saicic-won-the-pre",
        date: "27 Dec",
        mark: "primary",
        headline: "Serbia's student-backed candidate Radomir Saicic won the presidential election outright",
        line: "With 2,456 of 8,307 polling stations counted, the Republic Electoral Commission had Saicic, a 65-year-old chemistry professor, on 81.81%, Ivica Dacic on 10.24% and Bogoljub Karic on 4.87%. The Student List put his share at 86.6% and the pollster CRTA at 83.7%, with turnout of 33.2%. The vote replaced Aleksandar Vucic, who resigned the presidency to stand in October's parliamentary election, which the student movement won.",
        sources: [
          { label: "Republic Electoral Commission, via srbija.gov.rs", href: "https://www.srbija.gov.rs/vest/en/292578/saicic-wins-majority-of-votes-from-2456-polling-stations-processed.php" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cw2447qzr0vro" }
        ]
      },
      {
        id: "hezbollah-confirmed-that-israel-killed-its-chief-of-staff-ne",
        date: "27 Dec",
        mark: "two",
        headline: "Hezbollah confirmed that Israel killed its chief of staff near Beirut",
        line: "Hezbollah said on Sunday that Bilal Abu Issa, its chief of staff, was killed in an Israeli strike on the Dawhat al-Hoss area of Mount Lebanon the day before, describing him as martyred in a blatant Israeli aggression. Israel's military said it struck him at a hideout to remove an immediate threat. Abu Issa, born Mohammad Ali Sharaf in 1971, took command of Hezbollah's military in 2025. He had been second to secretary-general Naim Qassem.",
        sources: [
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/27/israel-kills-hezbollah-commander-lebanon-protests-suspended-what-we-know" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cw5yy4l24873o" }
        ]
      },
      {
        id: "the-houthis-claimed-four-attacks-on-saudi-power-stations-jed",
        date: "27 Dec",
        mark: "two",
        headline: "The Houthis claimed four attacks on Saudi power stations, Jeddah port and a military base",
        line: "The group said on Sunday it had struck Power Station No. 8 in Riyadh again, a second unspecified sensitive target in the capital, four sites at Jeddah port including a power station, a warehouse and an oil tank, and the headquarters of the 18th Brigade in Jazan. It said the attacks answered Saudi air strikes in Yemen. The Saudi-led coalition said the Houthis hit an electrical transformer at a Jeddah transmission station and vowed to respond firmly.",
        sources: [
          { label: "Anadolu Agency", href: "https://aa.com.tr/en/middle-east/houthis-claim-4-attacks-on-vital-facilities-military-sites-in-saudi-arabia/4172774" },
          { label: "Xinhua", href: "https://english.news.cn/20261228/0c0f1411f5c143c585d6ea33c6cca503/c.html" }
        ]
      },
      {
        id: "data-breaches-in-japan-may-have-exposed-630-million-records-",
        date: "27 Dec",
        mark: "two",
        headline: "Data breaches in Japan may have exposed 630 million records in 2026, a survey found",
        line: "The cybersecurity firm Macnica counted 642 publicly reported incidents of confirmed or suspected data leaks from unauthorised access between January and 14 December, affecting 637.92 million records, about 19 times the roughly 33 million of 2025. Victims ranged from large IT and financial firms to small businesses and local governments. Many of the attacks are believed to have used artificial intelligence to find vulnerabilities.",
        sources: [
          { label: "Kyodo News", href: "https://english.kyodonews.net/articles/-/95715" },
          { label: "TMC Insight", href: "https://insight.tmcnet.com/insight/japan-data-breaches-may-have-exposed-638-million-records-7e8c41" }
        ]
      }
    ]
  },
  {
    short: "Sat 26",
    long: "Saturday 26 December",
    stories: [
      {
        id: "israel-struck-hezbollah-s-chief-of-staff-near-beirut-and-his",
        date: "26 Dec",
        mark: "caveat",
        headline: "Israel struck Hezbollah's chief of staff near Beirut, and his fate was unclear",
        line: "The Israeli military said it struck Bilal Abu Issa, Hezbollah's chief of staff, at a hideout in the Mount Lebanon area on Saturday, in what it called an operation to remove an immediate threat. It was the closest Israeli strike to Beirut in months. Lebanon's state news agency said an apartment building in Dohet al-Hoss was hit, and there was no immediate word on casualties. Hezbollah had not commented.",
        note: "Whether Abu Issa was killed is not confirmed. Israel's military said he was the target, Israeli media reported that it believes he was likely killed, and Hezbollah had made no statement.",
        sources: [
          { label: "IDF", href: "https://www.idf.il/en/mini-sites/idf-press-releases-israel-at-war/december-26-pr/hezbollahs-chief-of-staff-bilal-abu-issa-struck-in-the-mount-lebanon-area/" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cw5yy4l24873o" },
          { label: "AP", href: "https://apnews.com/article/israel-strike-hezbollah-6258d868814cc80d84033723ce013083" }
        ]
      },
      {
        id: "israel-killed-the-head-of-hamas-s-west-bank-operations-in-a-",
        date: "26 Dec",
        mark: "two",
        headline: "Israel killed the head of Hamas's West Bank operations in a strike near Gaza City",
        line: "The Israeli military and Shin Bet said in a joint statement that they had eliminated Shakib al-Awiwi, also known as Abu Shaaban, who they said ran Hamas's West Bank headquarters from Gaza. Palestinian medical sources said he was killed in an air strike in Gaza City on Saturday evening. Hamas confirmed his death. Gaza emergency services said 11 people were killed by Israeli strikes on Saturday.",
        sources: [
          { label: "IDF", href: "https://www.idf.il/en/mini-sites/idf-press-releases-israel-at-war/december-26-pr/eliminated-head-of-hamas-judea-samaria-headquarters-shakeeb-owewi/" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cw5yy4l24873o" },
          { label: "The Times of Israel", href: "https://www.timesofisrael.com/liveblog_entry/hamas-confirms-head-of-its-west-bank-terror-efforts-killed-in-israeli-strike-in-gaza/" }
        ]
      },
      {
        id: "us-regulators-rerouted-south-florida-flights-over-unspecifie",
        date: "26 Dec",
        mark: "two",
        headline: "US regulators rerouted South Florida flights over unspecified special operations",
        line: "The Federal Aviation Administration sent South Florida-bound flights around a stretch of airspace through Saturday evening, citing unspecified \"special operations\" and putting the chance of an extension at moderate. The move came as media reports said a US Navy ship carrying helicopters had been seen off Cuba's coast, and as Trump weighed military action against the island, which he said on Thursday he would decide on within weeks.",
        sources: [
          { label: "Anadolu Agency", href: "https://aa.com.tr/en/americas/faa-reroutes-south-florida-flights-amid-mounting-us-cuba-tensions/4171466" },
          { label: "The Standard, with Reuters", href: "https://www.thestandard.com.hk/world/article/352383/FAA-reroutes-Florida-flights-as-US-warship-nears-Cuba" }
        ]
      },
      {
        id: "south-korea-began-work-on-a-nuclear-powered-submarine-with-i",
        date: "26 Dec",
        mark: "two",
        headline: "South Korea began work on a nuclear-powered submarine, with its fuel still unresolved",
        line: "President Lee Jae Myung said on Saturday that his government had set a budget to develop a detailed blueprint for the country's first nuclear-powered submarine, and that Seoul has the technology to build it. How to obtain enriched uranium from the United States for the reactor is still being negotiated, he said. Under an agreement between the two leaders, Washington has allowed South Korea to use nuclear material for submarine construction.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/south-korea-us-nuclear-submarine-fuel-8c655e7685e10b8299443a1d6c42287e" },
          { label: "Yonhap", href: "https://en.yna.co.kr/view/AEN20261226001400315" }
        ]
      },
      {
        id: "congo-s-ebola-outbreak-passed-7-000-deaths-the-second-deadli",
        date: "26 Dec",
        mark: "two",
        headline: "Congo's Ebola outbreak passed 7,000 deaths, the second deadliest on record",
        line: "Congo's health ministry reported 7,021 deaths from 13,946 confirmed cases, with 3,921 people recovered, in the country's fastest-growing Ebola outbreak. The rare Bundibugyo virus has no approved vaccine or specific treatment, though trials are under way. More than 130 attacks on health facilities have been recorded since the outbreak was declared in May, and four of the eight affected provinces are engulfed in fighting.",
        sources: [
          { label: "NBC News, with AP", href: "https://www.nbcnews.com/world/africa/congos-fastest-growing-ebola-outbreak-tops-7000-deaths-rcna616463" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/26/ebola-death-toll-surpasses-7000-in-dr-congo" }
        ]
      },
      {
        id: "a-strike-on-a-school-sheltering-displaced-families-in-taiz-k",
        date: "26 Dec",
        mark: "caveat",
        headline: "A strike on a school sheltering displaced families in Taiz killed seven people",
        line: "The strike hit the Saynah educational compound in the southwestern Yemeni city on Saturday, killing seven people and wounding 60, according to the Yemeni government army, whose spokesman accused the Houthis of carrying it out. A Houthi military official, speaking anonymously, denied responsibility and blamed Saudi aircraft.",
        note: "Who fired is disputed and neither account has been independently verified. The casualty figures come from the government army's statement, and no independent count was available.",
        sources: [
          { label: "Xinhua", href: "https://english.news.cn/20261228/3d06d7d8e3c94223a11767c335702356/c.html" },
          { label: "Anadolu Agency", href: "https://www.aa.com.tr/en/world/morning-briefing-dec-27-2026/4172144" }
        ]
      },
      {
        id: "north-korean-hackers-used-us-ai-tools-to-steal-more-than-400",
        date: "26 Dec",
        mark: "caveat",
        headline: "North Korean hackers used US AI tools to steal more than $400 million in crypto, a report said",
        line: "The Wall Street Journal reported that data from servers tied to an operation the FBI calls FaceStealer showed more than 1,400 victims and more than $400 million in stolen cryptocurrency. The hackers used ChatGPT, Gemini, Claude and Grok at nearly every stage, from writing malware to impersonating victims on video calls, alongside ordinary social engineering. Binance told the paper it knew of the breaches and had addressed them.",
        note: "The figures and the details of the operation come from one newspaper's investigation. No agency has published its own account, and Binance gave no further detail.",
        sources: [
          { label: "TechCrunch", href: "https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/" },
          { label: "Anadolu Agency", href: "https://h.aa.com.tr/en/asia-pacific/north-korean-hackers-use-us-ai-tools-to-steal-over-400m-in-crypto-report/4171981" }
        ]
      }
    ]
  },
  {
    short: "Fri 25",
    long: "Friday 25 December",
    stories: [
      {
        id: "a-crowd-crush-at-a-christmas-charity-event-in-nigeria-killed",
        date: "25 Dec",
        mark: "two",
        headline: "A crowd crush at a Christmas charity event in Nigeria killed at least 19 people",
        line: "The crush happened at the City Boy Movement secretariat in Calabar, the capital of Cross River state, on Friday, as crowds gathered expecting a rice distribution. Police spokesman Sunday Akata said 19 people died, 15 of them women and four men including a child, and 12 were injured. He said word of a rice handout had spread but no rice was being distributed. Amnesty International Nigeria called for an investigation, saying more than 180 people have died at rice-sharing stampedes since May 2023.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/nigeria-stampede-christmas-charity-68c1070deab91b557bd06b8da8a0c24f" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/25/stampede-at-nigeria-christmas-charity-event-kills-19" }
        ]
      },
      {
        id: "russia-fired-missiles-at-kyiv-about-an-hour-after-the-christ",
        date: "25 Dec",
        mark: "two",
        headline: "Russia fired missiles at Kyiv about an hour after the Christmas ceasefire expired",
        line: "The 48-hour truce ended at 23:01 Kyiv time on Friday with no major strikes reported during it, though both sides accused each other of violations. Russia rejected Ukrainian and European calls to extend it. Explosions were heard in Kyiv just after midnight; the mayor said an infrastructure facility was hit, and the city's military administration said a five-storey building was damaged in the Desnyanskyi district. Ukrainian officials said Russian attacks on Friday killed two people and wounded eight.",
        sources: [
          { label: "BBC", href: "https://www.bbc.com/news/articles/cqlyyvv34eydo" },
          { label: "The Guardian", href: "https://www.theguardian.com/world/2026/dec/25/russian-attacks-ukraine-christmas-truce-violations" }
        ]
      },
      {
        id: "iran-designated-the-royal-australian-navy-a-terrorist-organi",
        date: "25 Dec",
        mark: "primary",
        headline: "Iran designated the Royal Australian Navy a terrorist organisation",
        line: "Iran's foreign ministry announced the designation on Friday as a reciprocal measure, citing a 2019 law that requires countermeasures against countries that comply with or support the US designation of the Revolutionary Guard Corps as a terrorist organisation. Australia listed the IRGC as a terrorist entity in November 2025, citing intelligence that it planned attacks on the Jewish community. The ministry said Australia would bear all consequences of its decision.",
        sources: [
          { label: "Iran Ministry of Foreign Affairs", href: "https://en.mfa.ir/portal/newsview/799965" },
          { label: "Arab News, with Reuters", href: "https://www.arabnews.com/middle-east/iran-designates-the-australian-navy-as-a-terrorist-organization-3017753" }
        ]
      },
      {
        id: "japan-s-defence-minister-admitted-communication-failures-ove",
        date: "25 Dec",
        mark: "two",
        headline: "Japan's defence minister admitted communication failures over a soldier's death",
        line: "Shinjiro Koizumi said on Friday that he had failed to communicate with top officials about the September death of a Ground Self-Defence Force officer during an unofficial training session, and that he bore ultimate responsibility. A special inspection he ordered found he did not actively seek information and that reports to him left out important details; internal emails had described the activity as a martial arts event. Five people, including four soldiers, were arrested last week.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/japan-army-assault-death-defense-koizumi-847c171aa2a96fb5233bd0955cd20d0e" },
          { label: "The Japan Times", href: "https://www.japantimes.co.jp/news/2026/12/25/japan/politics/koizumi-gsdf-death-reporting/" }
        ]
      },
      {
        id: "sudan-s-army-and-the-rsf-fought-near-the-ethiopian-border-an",
        date: "25 Dec",
        mark: "two",
        headline: "Sudan's army and the RSF fought near the Ethiopian border, and Sudan shut the crossing",
        line: "The Sudanese army said on Friday that it was fighting RSF fighters who crossed from Ethiopia at dawn, and that it had destroyed vehicles and killed or wounded dozens of them. Both sides claimed victory at the Al-Qallabat crossing, which Sudan closed. The governor of Gedaref accused Ethiopia of taking part in the attack; Ethiopia's prime minister had said a day earlier that no attacks on Sudan would be launched from its territory.",
        note: "Reuters said it could not independently confirm the battlefield accounts, which come from the two sides.",
        sources: [
          { label: "Reuters", href: "https://www.devdiscourse.com/article/international/4025928-reuters-world-news-summary" },
          { label: "Anadolu Agency", href: "https://www.aa.com.tr/en/africa/sudanese-army-reports-clashes-with-rsf-fighters-allegedly-crossing-border-from-ethiopia/4170954" }
        ]
      },
      {
        id: "an-iran-backed-iraqi-militia-said-it-attacked-a-us-base-in-k",
        date: "25 Dec",
        mark: "caveat",
        headline: "An Iran-backed Iraqi militia said it attacked a US base in Kuwait",
        line: "Kataib Hezbollah said on its Telegram channel on Friday that it targeted a US base in Kuwait on Thursday, in what it called a response to recent American aggression against Iraq. Kuwait's foreign ministry said drone attacks on the country had been launched from Iraqi territory by armed groups and militias, and its air defences said they responded to hostile drones.",
        note: "The attack is the militia's own claim. There was no immediate confirmation from the United States or Kuwait that a base was hit, and no casualty report from either government.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/christmas-mideast-gaza-25-december-2026-3fca42eebe76f34017d905e028e1c84a" },
          { label: "Anadolu Agency", href: "https://aa.com.tr/en/middle-east/iraq-s-kataib-hezbollah-claims-thursday-attack-on-us-base-in-kuwait/4171390" }
        ]
      },
      {
        id: "pakistan-stopped-al-jazeera-from-operating-in-the-country-an",
        date: "25 Dec",
        mark: "two",
        headline: "Pakistan stopped Al Jazeera from operating in the country and shut its Islamabad bureau",
        line: "Pakistan's government said on Friday that Al Jazeera could no longer operate its Islamabad office without meeting regulatory requirements, after a dispute over the network's coverage of a militant attack that killed eight hostages. Al Jazeera condemned the closure as a serious escalation that undermines press freedom and called for it to be reversed, saying its broadcasts and website had been disrupted in Pakistan since 5 December.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/pakistan-al-jazeera-permit-attack-coverage-islamabad-a431eee64d0350a861c3c2539b44e818" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cqz00rxr929lo" }
        ]
      }
    ]
  },
  {
    short: "Thu 24",
    long: "Thursday 24 December",
    stories: [
      {
        id: "a-suicide-bomber-killed-at-least-27-people-at-a-funeral-in-n",
        date: "24 Dec",
        mark: "two",
        headline: "A suicide bomber killed at least 27 people at a funeral in northwestern Pakistan",
        line: "The bomber detonated among mourners at funeral prayers in Qambar Khel village in the Bara subdivision of Khyber district, Khyber Pakhtunkhwa province, on Thursday. Police and rescue officials put the toll at 27 dead and about 20 wounded; provincial officials had earlier reported 18 dead. No group claimed the attack. Provincial police blamed the Pakistan Taliban, which denied responsibility and condemned the bombing.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/pakistan-funeral-bombing-northwest-85b9b651ac246fdf24edbb4fc076f188" },
          { label: "Al Jazeera", href: "https://www.aljazeera.com/news/2026/12/24/bomb-kills-at-least-10-people-at-funeral-ceremony-in-northwestern-pakistan" }
        ]
      },
      {
        id: "afghanistan-said-it-struck-a-pakistani-intelligence-site-and",
        date: "24 Dec",
        mark: "two",
        headline: "Afghanistan said it struck a Pakistani intelligence site, and Pakistan called the claim baseless",
        line: "Afghanistan's defence ministry said on Thursday that its forces struck a joint intelligence facility in North Waziristan, which it said housed Pakistani intelligence personnel and fighters from Daesh and other groups, in retaliation for Pakistani strikes in Paktika a day earlier. Pakistan's information ministry dismissed the account as fabricated and said no such strike took place, calling the claim a distraction from militant groups operating from Afghan soil.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/afghanistan-retaliatory-strikes-northwestern-pakistan-ff195714d5c2c966518d5d9cdf9238db" },
          { label: "Arab News Pakistan", href: "https://www.arabnews.pk/pakistan/islamabad-rejects-afghanistans-claims-of-striking-intelligence-facility-in-north-west-pakistan-3010924" }
        ]
      },
      {
        id: "trump-said-he-will-sign-the-bill-curbing-china-s-access-to-a",
        date: "24 Dec",
        mark: "two",
        headline: "Trump said he will sign the bill curbing China's access to advanced AI chips",
        line: "Trump told NBC News on Thursday that he would not veto the legislation, which Congress approved with overwhelming support, and said he would use the discretion it gives him over which chips may still be sold. The law gives Congress a role in advanced chip exports, requires companies to track chips to curb smuggling and presses allies to restrict sales of chipmaking equipment. China's foreign ministry said it would take resolute measures to protect its interests.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/trump-china-ai-chip-controls-congress-315ba62255081296ea4ecfecb404d7b1" },
          { label: "The Guardian", href: "https://www.theguardian.com/us-news/2026/dec/24/trump-china-chip-crackdown-cuba-military" }
        ]
      },
      {
        id: "trump-said-he-will-decide-within-weeks-whether-to-take-milit",
        date: "24 Dec",
        mark: "two",
        headline: "Trump said he will decide within weeks whether to take military action against Cuba",
        line: "In a Christmas Eve phone call with NBC News, Trump said \"we don't know, but over the next couple of weeks we'll figure it out\", and that Cuba \"can't have anything that's even potentially offensive\". He said Secretary of State Marco Rubio had been speaking to Cuba a lot, and that \"nobody knows\" whether military action would change the island's leadership. He added that Cuba is \"a little bit early on the schedule\".",
        sources: [
          { label: "NBC News", href: "https://www.nbcnews.com/politics/donald-trump/trump-decide-military-action-cuba-weapons-rcna616313" },
          { label: "AFP", href: "https://www.afp.com/en/trump-says-weighing-whether-cuba-military-action-necessary-nbc" }
        ]
      },
      {
        id: "ukraine-s-christmas-ceasefire-largely-held-on-its-first-day-",
        date: "24 Dec",
        mark: "two",
        headline: "Ukraine's Christmas ceasefire largely held on its first day, with both sides alleging violations",
        line: "The US-brokered truce took effect at 23:01 on Wednesday and is due to expire at 23:01 on Friday. Zelensky said most of the front was \"calm\" but that civilians had been killed by Russian shelling and drones on the front line. Russia's defence ministry said its forces were observing the truce and had logged 346 Ukrainian violations; Ukraine's General Staff said it had recorded more than 100 Russian ones. Putin called the violations minor. Russian strikes in the hours before the truce killed at least 17 people, officials said.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/russia-ukraine-war-ceasefire-trump-e3b92129ffc2db9cc4e56f2ef914c482" },
          { label: "CBC, with Reuters", href: "https://www.cbc.ca/news/world/christmas-truce-ukraine-russia-9.7474142" }
        ]
      },
      {
        id: "iran-said-11-vessels-hit-sea-mines-near-the-strait-of-hormuz",
        date: "24 Dec",
        mark: "caveat",
        headline: "Iran said 11 vessels hit sea mines near the Strait of Hormuz in two days",
        line: "Iran's army said four more oil tankers caught fire after striking sea mines between Wednesday night and Thursday morning, bringing the two-day total to 11 in the eastern Strait of Hormuz and the western Gulf of Oman. It said the tankers had switched off their identification systems and ignored Iran's passage requirements, and described them as non-compliant.",
        note: "The count is Iran's own, carried by the semi-official Tasnim agency and Iranian state media. Euronews said it could not independently verify the videos or the number of vessels, and no shipping authority has confirmed the figure. Iran's Revolutionary Guards also said they destroyed a fourth US unmanned vessel in the strait.",
        sources: [
          { label: "Euronews", href: "https://www.euronews.com/2026/12/24/iran-says-four-oil-tankers-hit-sea-mines-and-caught-fire-in-strait-of-hormuz" },
          { label: "Dawn, citing Al Jazeera", href: "https://www.dawn.com/news/2053442/iran-says-four-more-tankers-hit-sea-mines-east-of-strait-of-hormuz" }
        ]
      },
      {
        id: "the-death-toll-from-the-peru-landslide-rose-to-64-with-60-pe",
        date: "24 Dec",
        mark: "two",
        headline: "The death toll from the Peru landslide rose to 64, with 60 people still missing",
        line: "The provincial prosecutor for Puno, Emil Mamani, gave the figure on Thursday, up from 61 earlier in the day and 54 on Wednesday. The mudslide struck a stretch of the Interoceanic Highway near San Gaban in Puno on Monday night, burying buses and cars. The National Institute of Civil Defence reported 59 injured, and about 10,000 residents of San Gaban were cut off after the slide destroyed 2.4km of road.",
        sources: [
          { label: "Anadolu Agency", href: "https://www.aa.com.tr/en/americas/death-toll-in-peru-landslide-climbs-to-64-as-rescue-operations-continue/4170490" },
          { label: "France 24", href: "https://www.france24.com/es/am%C3%A9rica-latina/20261224-asciende-a-64-el-n%C3%BAmero-de-muertos-por-una-avalancha-de-lodo-en-per%C3%BA-60-personas-siguen-desaparecidas" }
        ]
      },
      {
        id: "flooding-in-congo-s-capital-killed-at-least-115-people-over-",
        date: "24 Dec",
        mark: "two",
        headline: "Flooding in Congo's capital killed at least 115 people over four days",
        line: "Days of heavy rain flooded Kinshasa from Monday through Thursday, killing at least 115 people, authorities said. A health ministry report seen by Reuters put the toll at 81 dead on Wednesday and Thursday alone, with 12 people missing, more than 5,600 households affected, at least 10 health facilities damaged and wells and latrines hit.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/congo-flooding-kinshasa-91d8e043e8760a68902b659ddaf03b6e" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cmx22n1ekdz3o" },
          { label: "Reuters", href: "https://www.devdiscourse.com/article/international/4025822-reuters-world-news-summary" }
        ]
      },
      {
        id: "a-dutch-court-banned-the-sale-of-meta-s-smart-glasses-in-the",
        date: "24 Dec",
        mark: "primary",
        headline: "A Dutch court banned the sale of Meta's smart glasses in the Netherlands",
        line: "The preliminary relief judge at the Amsterdam court ruled on Thursday that selling the camera-equipped glasses in the Netherlands is unlawful, and also barred Meta from processing and using recordings of people in the country to train AI models. The cases were brought by the foundations Offlimits and Firewall and the consumer association Consumentenbond against Meta and Luxottica. Meta must comply from 18 January 2027 or pay 100,000 euros a day, up to 10 million.",
        sources: [
          { label: "Rechtspraak, Netherlands judiciary", href: "https://www.rechtspraak.nl/organisatie-en-contact/organisatie/rechtbanken/rechtbank-amsterdam/nieuws/2026/12/verkoop-meta-bril-in-nederland-verboden" },
          { label: "AP", href: "https://apnews.com/article/netherlands-meta-glasses-ban-18dbbeb3bfd5f4401945d70ae9c43b5f" }
        ]
      }
    ]
  },
  {
    short: "Wed 23",
    long: "Wednesday 23 December",
    stories: [
      {
        id: "paktika",
        date: "23 Dec",
        mark: "two",
        headline: "Pakistani aircraft struck homes in eastern Afghanistan, and the two sides give different tolls",
        line: "The strikes hit Barmal district in Paktika province before dawn. Afghanistan's deputy government spokesman said 12 civilians were killed and 20 injured; Pakistan said it struck militant hideouts and denied killing civilians; the UN mission in Afghanistan confirmed at least eight civilians killed and 19 injured.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/afghanistan-pakistan-kabul-airstrikes-dd9fcdd4d49f620ac556dcf2e74ca467" },
          { label: "RFE/RL, on UNAMA", href: "https://www.rferl.org/a/afghanistan-taliban-pakistan-air-strikes-civilians/33926377.html" }
        ]
      },
      {
        id: "taliban-visas",
        date: "23 Dec",
        mark: "caveat",
        headline: "Germany is holding back visas for four more Taliban-appointed consular officials",
        line: "The four are waiting in Qatar to join Afghanistan's missions in Berlin and Bonn, where they were to help German authorities arrange returns of Afghan nationals. Germany's foreign ministry confirmed to NDR that no visas had been issued, and did not explain the delay.",
        note: "This rests on one broadcaster's reporting. NDR also reports the Taliban have stalled deportation flights to press for more consular staff; that part is not confirmed by either government.",
        sources: [
          { label: "Amu TV, carrying the NDR report", href: "https://amu.tv/259408/" },
          { label: "MDR", href: "https://www.mdr.de/mdr-aktuell-nachrichtenradio/audio/audio-3672530.html" }
        ]
      },
      {
        id: "two-australian-regulators-went-offline-for-the-holidays-on-c",
        date: "23 Dec",
        mark: "primary",
        headline: "Two Australian regulators went offline for the holidays on cyber advice",
        line: "The Tax Office takes some services offline from 24 December to 4 January and says its systems were not breached; the communications regulator suspends some online services from midday on 24 December, with BetStop still running. Both acted on advice from Home Affairs and the Australian Signals Directorate about emerging internet-facing threats.",
        sources: [
          { label: "Australian Tax Office", href: "https://www.ato.gov.au/media-centre/ato-takes-precautionary-steps-to-strengthen-system-security" },
          { label: "ACMA", href: "https://www.acma.gov.au/temporary-changes-acma-online-services" }
        ]
      },
      {
        id: "treasury-set-the-test-for-letting-states-regulate-stablecoin",
        date: "23 Dec",
        mark: "primary",
        headline: "Treasury set the test for letting states regulate stablecoin issuers",
        line: "The final rule sets out the principles for deciding whether a state regime is \"substantially similar\" to the federal one, which is what lets an issuer with up to $10 billion in outstanding tokens choose state supervision. It also lets existing state-licensed issuers keep running for up to twelve months while the certification process moves.",
        sources: [
          { label: "US Treasury", href: "https://home.treasury.gov/news/press-releases/sb0721" }
        ]
      },
      {
        id: "saudi-strikes-hit-a-market-in-sanaa-and-the-only-casualty-fi",
        date: "23 Dec",
        mark: "caveat",
        headline: "Saudi strikes hit a market in Sanaa, and the only casualty figures come from the Houthis",
        line: "A strike on a market in the Bani al-Harith district of Sanaa killed one person and wounded eight, and a strike in Taiz wounded three more, said Anees al-Asbahi, spokesman for the Houthi-run health ministry, who blamed Saudi Arabia. The Houthis' Al-Masirah television reported that 21 shops burned at the market and said there were further strikes on the city.",
        note: "The toll rests on one side of the war, and the figures differ between reports: the AP account gives one dead and eight wounded in Sanaa, Xinhua gives one dead and 11 wounded across both attacks. Saudi Arabia did not respond to a request for comment, and no independent count was available.",
        sources: [
          { label: "AP, via Naharnet", href: "https://www.naharnet.com/stories/en/324630" },
          { label: "Xinhua", href: "https://english.news.cn/20261224/5efa6f6fc3d740f08c0a7a4aa793b814/c.html" }
        ]
      },
      {
        id: "serbia-s-speaker-handed-dejan-soskic-the-mandate-to-form-a-g",
        date: "23 Dec",
        mark: "two",
        headline: "Serbia's speaker handed Dejan Soskic the mandate to form a government",
        line: "Aleksandar Cupic, the parliament speaker who is acting as president, proposed Soskic after consultations with the parties elected on 25 October, when the student movement's list won a landslide. Soskic is a university professor, businessman and former central bank governor. The Student List said it expects a cabinet of 19 or 20 ministries by mid-January; the opposition Serbian Progressive Party said it will not back him, questioning his political legitimacy.",
        sources: [
          { label: "RTS", href: "https://www.rts.rs/lat/vesti/politika/6113339/cupic-poverio-mandat-soskicu-znacice-nam-finansijski-strucnjak-na-celu-vlade.html" },
          { label: "N1", href: "https://n1info.rs/english/news/cupic-formally-proposes-dejan-soskic-for-pm-designate-new-government-expected-by-mid-january/" },
          { label: "Reuters", href: "https://www.devdiscourse.com/article/international/4025328-serbia-gives-dejan-soskic-mandate-to-form-government" }
        ]
      },
      {
        id: "japan-enacted-a-law-cutting-31-proportional-representation-s",
        date: "23 Dec",
        mark: "two",
        headline: "Japan enacted a law cutting 31 proportional representation seats, its largest postwar reduction",
        line: "The upper house passed the bill 145 to 99 on the last day of an extended 80-day Diet session, with the ruling LDP, its coalition partner the Japan Innovation Party and the opposition Democratic Party for the People behind it. Proportional representation seats fall from 176 to 145 in the 465-member lower house, the Chugoku and Shikoku blocks merge, and the allocation formula shifts toward smaller parties. Other opposition parties argued the cut weakens proportional representation. The law is expected to take effect in 2027.",
        sources: [
          { label: "NHK World", href: "https://www3.nhk.or.jp/nhkworld/news/20261223de96536/" },
          { label: "Kyodo News", href: "https://english.kyodonews.net/articles/-/95341" }
        ]
      },
      {
        id: "washington-and-beijing-extended-their-trade-truce-by-six-mon",
        date: "23 Dec",
        mark: "two",
        headline: "Washington and Beijing extended their trade truce by six months, to 10 July 2027",
        line: "Treasury Secretary Scott Bessent and Trade Representative Jamieson Greer announced the extension of the Busan agreement in a joint statement, saying it \"avoids unnecessary disruption to the economy\". The truce, struck in October 2025, had been due to expire on 10 January; it lowered tariffs between the two economies and suspended export controls, including Chinese restrictions on rare earths. China had not commented when the announcement was made. Trump, at a bill signing in Florida, said the extension would \"avoid further escalation\".",
        sources: [
          { label: "BBC", href: "https://www.bbc.com/news/articles/cwr55m6j35r9o" },
          { label: "Politico", href: "https://www.politico.com/news/2026/12/23/us-china-agree-to-six-month-extension-of-trade-truce-01227067" }
        ]
      },
      {
        id: "a-48-hour-christmas-ceasefire-began-in-ukraine-after-a-day-o",
        date: "23 Dec",
        mark: "two",
        headline: "A 48-hour Christmas ceasefire began in Ukraine after a day of heavy Russian strikes",
        line: "The truce took effect at 23:00 Kyiv time on Wednesday, the first of three 48-hour pauses agreed for Christmas, New Year and Orthodox Christmas. Both defence ministries said they would observe it, and both said they would respond to violations. Before it began, Russian missiles and drones hit Kyiv, Zaporizhzhia and Dnipro, killing at least 16 people according to the BBC and at least 19 according to ABC. Ukraine's foreign minister said a Russian strike hit the International Committee of the Red Cross delegation building in central Kyiv and set it on fire; the ICRC condemned the strike and said one person was lightly injured.",
        sources: [
          { label: "BBC", href: "https://www.bbc.com/news/articles/c9m228j70d4go" },
          { label: "ABC News", href: "https://www.abc.net.au/news/2026-12-24/ukraine-russia-ceasefire-strikes/107533644" }
        ]
      },
      {
        id: "the-un-general-assembly-appointed-catherine-pollard-caretake",
        date: "23 Dec",
        mark: "primary",
        headline: "The UN General Assembly appointed Catherine Pollard caretaker secretary-general",
        line: "With the Security Council unable to agree on a nominee, the 193-member Assembly appointed Pollard, currently under-secretary-general for management strategy, policy and compliance, by acclamation for a term running from 1 January to 28 February 2027. She took the oath of office the same day and will be the first woman to lead the organisation. Guterres's second term ends on 31 December, and the resolution stresses that the selection of his successor continues.",
        sources: [
          { label: "UN News", href: "https://news.un.org/en/story/2026/12/1169065" },
          { label: "General Assembly draft resolution A/81/L.45", href: "https://www.un.org/pga/81/documents/draft-resolution-caretaker-secretary-general-22-december-2026/" }
        ]
      }
    ]
  },
  {
    short: "Tue 22",
    long: "Tuesday 22 December",
    stories: [
      {
        id: "starship",
        date: "22 Dec",
        mark: "primary",
        headline: "SpaceX caught both halves of Starship, the first full recovery of an orbital rocket",
        line: "The Super Heavy booster was caught by the tower arms on Monday. The ship came back from orbit 22 hours later and was caught the same way, after deploying 24 Starlink satellites.",
        sources: [
          { label: "SpaceX mission page", href: "https://www.spacex.com/launches/starship-flight-16" },
          { label: "AP", href: "https://apnews.com/article/starship-spacex-elon-musk-rocket-40de4c4b968b6d17f1c874b0c1ea680d" }
        ]
      },
      {
        id: "fp7",
        date: "22 Dec",
        mark: "caveat",
        headline: "Ukraine says one of its own ballistic missiles hit a Russian target for the first time",
        line: 'Zelensky said the FP-7, made by Fire Point, struck a Russian military target, calling it "the first 100% effective strike" with a Ukrainian ballistic missile. No independent confirmation of the target has been published.',
        note: "The only account of the strike is the Ukrainian government's, and the video it released.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/ukraine-russia-war-fp-7-ballistic-missile-6780ecf6eed37dc81bbe8c2d88cee46b" },
          { label: "Ukrinform", href: "https://www.ukrinform.net/rubric-ato/4197794-zelensky-ukraine-uses-fp7-ballistic-missile-for-first-time-to-strike-russian-target.html" }
        ]
      },
      {
        id: "cockroach",
        date: "22 Dec",
        mark: "two",
        headline: "The Cockroach movement starts turning itself into an organisation",
        line: "Thirty-nine newly elected village council heads, or sarpanches, in Rajasthan's tribal belt joined the Cockroach Janta Party at an event in Udaipur, the party said. Thirty-five of them are Gen Z. The movement began in May as a satirical post about a courtroom remark and became India's most visible youth protest.",
        note: "The numbers are the party's own count, reported by both outlets.",
        sources: [
          { label: "India Today", href: "https://www.indiatoday.in/india/story/cockroach-janta-party-udaipur-39-sarpanches-join-cjp-rajasthan-gen-z-ashutosh-ranka-3067572-2026-12-23" },
          { label: "NDTV", href: "https://www.ndtv.com/india-news/39-sarpanches-35-of-them-gen-z-join-cockroach-janta-party-in-rajasthans-udaipur-12505800" }
        ]
      },
      {
        id: "red-cross",
        date: "21-22 Dec",
        mark: "two",
        headline: "The US government agreed to sell the Red Cross headquarters to Trump's library foundation",
        line: "The General Services Administration confirmed a purchase and sale agreement for the block near the White House, for $25 million. Congress designated the building the Red Cross's permanent headquarters in 1913, and the Red Cross says it sees no legal basis for a sale. Democrats have promised to try to block it.",
        sources: [
          { label: "NBC News, on the GSA", href: "https://www.nbcnews.com/politics/trump-administration/trump-administration-sell-red-cross-headquarters-presidents-library-rcna615951" },
          { label: "AP", href: "https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645" }
        ]
      },
      {
        id: "clint-eastwood-died-at-96",
        date: "22 Dec",
        mark: "two",
        headline: "Clint Eastwood died at 96",
        line: "Eastwood died of natural causes on Tuesday at his ranch in Carmel, California, his family's spokesperson said. He played the Man with No Name in Sergio Leone's westerns and Harry Callahan in Dirty Harry, then won Oscars as director of \"Unforgiven\" and \"Million Dollar Baby\". He was 96, and is survived by eight children.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/clint-eastwood-died-94b492531f9e32c150aeeb2c8f4bfe4f" },
          { label: "BBC", href: "https://www.bbc.com/news/articles/cle0xl2xxx7o" }
        ]
      },
      {
        id: "trump-said-he-had-no-immediate-plan-to-strike-iran-after-mee",
        date: "22 Dec",
        mark: "two",
        headline: "Trump said he had no immediate plan to strike Iran after meeting Israel's Eisenkot",
        line: "The two met for more than an hour at Mar-a-Lago on Tuesday, Trump's first face-to-face meeting with Eisenkot since he replaced Benjamin Netanyahu as Israeli prime minister this month. Trump said Iran was \"doing very poorly\" and that \"we have no immediate plan at all\", after Netanyahu had urged new strikes on Iran earlier the same day. Trump also said he discussed his plan to end US military aid to Israel by the end of 2026, saying Israel no longer needs the money.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3" },
          { label: "The Guardian", href: "https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago" }
        ]
      }
    ]
  },
  {
    short: "Mon 21",
    long: "Monday 21 December",
    stories: [
      {
        id: "match-act",
        date: "20-21 Dec",
        mark: "two",
        headline: "Congress passed the MATCH Act, pulling allied chipmaking equipment into US export controls",
        line: "The Senate cleared the package unanimously at the weekend and the House passed it 331-0 on Monday. It now goes to the president. The bill would extend US export controls to chipmaking equipment made by allied companies and sold to China, which puts ASML at the centre of the rules; the EU and the Dutch government objected.",
        sources: [
          { label: "AP", href: "https://apnews.com/article/asml-match-act-china-chips-nvidia-semiconductor-ba1fe950c5155986810fb0067e1c94e3" },
          { label: "CNBC", href: "https://www.cnbc.com/2026/12/23/asml-ai-chip-export-bill-china.html" },
          { label: "Bill text", href: "https://www.congress.gov/bill/119th-congress/senate-bill/4281" }
        ]
      }
    ]
  },
  {
    short: "Sat 19",
    long: "Saturday 19 December",
    stories: [
      {
        id: "gru",
        date: "19 Dec",
        mark: "caveat",
        headline: "US intelligence blames Russia's GRU for the blasts at a Serbian explosives plant",
        line: "The 12 December explosions at the Prva Iskra plant killed 14 people and injured more than 1,700. The New York Times reported the assessment from American and allied officials, and two senior US intelligence officials confirmed it to RFE/RL. It is described as preliminary.",
        note: "Nobody has been named, no document has been published, and the assessment is not final.",
        sources: [
          { label: "RFE/RL", href: "https://www.rferl.org/a/serbia-explosives-russia-involvement-gru-intelligence/33924187.html" },
          { label: "AP", href: "https://apnews.com/article/serbia-explosions-russia-sabotage-drones-f122a833fc614e47035dba7563c57685" }
        ]
      }
    ]
  },
  {
    short: "Thu 17",
    long: "Thursday 17 December",
    stories: [
      {
        id: "tiktok",
        date: "17 Dec",
        mark: "primary",
        headline: "The EU fined TikTok 1.91 billion euros over the design of its app",
        line: "The European Commission said infinite scroll, autoplay and highly personalised feeds drive compulsive use, and that TikTok failed to assess those risks as the Digital Services Act requires. TikTok says it will appeal.",
        sources: [
          { label: "European Commission", href: "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2854" },
          { label: "AP", href: "https://apnews.com/article/tiktok-fine-minors-children-social-media-8a224c67496fa130378b600b42e48e3f" }
        ]
      }
    ]
  },
  {
    short: "Tue 15",
    long: "Tuesday 15 December",
    stories: [
      {
        id: "galleri",
        date: "15 Dec",
        mark: "primary",
        headline: "The FDA approved the first blood test that screens for many cancers at once",
        line: "Galleri is approved for adults 50 and over who are not already being investigated for cancer. The NHS trial behind it, on more than 140,000 people, did not meet its main goal of reducing stage III and IV diagnoses, though fewer stage IV cancers were found. GRAIL cut the price to $799.",
        note: "Approval and the trial result point in different directions, and both are on the record.",
        sources: [
          { label: "FDA", href: "https://www.fda.gov/news-events/press-announcements/first-fda-approval-multi-cancer-detection-blood-test-adults-aged-50-and-older" },
          { label: "Trial result, Queen Mary London", href: "https://www.qmul.ac.uk/news/latest-news/2026/medicine-and-dentistry/fmd/major-nhs-trial-provides-new-evidence-on-multi-cancer-blood-test.html" }
        ]
      }
    ]
  }
];
function SourceLine({ sources }) {
  return /* @__PURE__ */ jsxs("p", { className: "vn-sources", children: [
    /* @__PURE__ */ jsx("span", { className: "vn-src-label", children: "Sources" }),
    sources.map((source, index) => /* @__PURE__ */ jsxs("span", { className: "vn-src", children: [
      index > 0 && /* @__PURE__ */ jsx("span", { className: "vn-sep", "aria-hidden": "true", children: "\xB7" }),
      /* @__PURE__ */ jsx(TextLink, { href: source.href, children: source.label })
    ] }, source.href))
  ] });
}
function StoryBlock({ story }) {
  return /* @__PURE__ */ jsxs("article", { className: "vn-item", children: [
    /* @__PURE__ */ jsxs("p", { className: "vn-meta", children: [
      /* @__PURE__ */ jsx("span", { className: `vn-mark vn-mark-${story.mark}`, children: MARKS[story.mark].label }),
      /* @__PURE__ */ jsx("span", { className: "vn-date", children: story.date })
    ] }),
    /* @__PURE__ */ jsx("h3", { className: "vn-headline", children: story.headline }),
    /* @__PURE__ */ jsx("p", { className: "vn-line", children: story.line }),
    story.note && /* @__PURE__ */ jsx("p", { className: "vn-note", children: story.note }),
    /* @__PURE__ */ jsx(SourceLine, { sources: story.sources })
  ] });
}
function App() {
  const [active, setActive] = react_default.useState(days[0].short);
  const index = Math.max(0, days.findIndex((day2) => day2.short === active));
  const day = days[index];
  const total = days.reduce((sum, entry) => sum + entry.stories.length, 0);
  function step(delta) {
    const next = Math.min(days.length - 1, Math.max(0, index + delta));
    setActive(days[next].short);
  }
  return /* @__PURE__ */ jsxs(FileCard, { children: [
    /* @__PURE__ */ jsx(
      Header,
      {
        title: "A news page you can check",
        fact: `${total} stories, checked Sat 2`,
        intro: "Every item here traces to a primary document, or to two independent outlets that agree. Each one carries the mark for which, and the links to see for yourself."
      }
    ),
    /* @__PURE__ */ jsx(Figure, { src: check_default, alt: "A teal check mark on a sand-coloured ground", caption: "Illustration, not a photograph." }),
    /* @__PURE__ */ jsx(Group, { label: "How to read this", heading: true, children: /* @__PURE__ */ jsx("div", { className: "vn-legend", children: Object.keys(MARKS).map((key) => /* @__PURE__ */ jsxs("div", { className: "vn-legend-row", children: [
      /* @__PURE__ */ jsx("span", { className: `vn-mark vn-mark-${key}`, children: MARKS[key].label }),
      /* @__PURE__ */ jsx("span", { className: "vn-legend-meaning", children: MARKS[key].meaning })
    ] }, key)) }) }),
    /* @__PURE__ */ jsxs(Group, { label: "By day, newest first", heading: true, children: [
      /* @__PURE__ */ jsx("div", { className: "vn-tabs", role: "tablist", "aria-label": "Days", children: days.map((entry, i) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          id: `vn-tab-${i}`,
          "aria-selected": entry.short === active,
          "aria-controls": "vn-panel",
          tabIndex: entry.short === active ? 0 : -1,
          className: `vn-tab${entry.short === active ? " is-active" : ""}`,
          onClick: () => setActive(entry.short),
          onKeyDown: (event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              step(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              step(-1);
            }
          },
          children: [
            /* @__PURE__ */ jsx("span", { className: "vn-tab-day", children: entry.short }),
            /* @__PURE__ */ jsx("span", { className: "vn-tab-count", children: entry.stories.length })
          ]
        },
        entry.short
      )) }),
      /* @__PURE__ */ jsxs("div", { id: "vn-panel", role: "tabpanel", "aria-labelledby": `vn-tab-${index}`, className: "vn-panel", children: [
        /* @__PURE__ */ jsx("p", { className: "vn-panel-date", children: day.long }),
        /* @__PURE__ */ jsx("div", { className: `vn-items${day.stories.length === 1 ? " vn-items-single" : ""}`, children: day.stories.map((story) => /* @__PURE__ */ jsx(StoryBlock, { story }, story.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Group, { label: "Left out", heading: true, children: /* @__PURE__ */ jsx(Callout, { title: "Two claims dropped", tone: "note", children: "The IRGC saying four oil tankers hit mines in the Strait of Hormuz: one side's claim, with no independent confirmation. And harassment allegations against Cockroach party volunteers: one outlet only." }) }),
    /* @__PURE__ */ jsx(Closing, { children: "Checked Saturday 2 January 2027. No item here is an outlet's unsourced claim; any that rest on a single account are marked so." })
  ] });
}

// main-static.tsx
createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsx(App, {}));
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/chunk-HT4INDD5.mjs:
react-router/dist/development/dom-export.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router-dom/dist/index.mjs:
  (**
   * react-router-dom v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
