#!/usr/bin/env node
// career-compass CLI (mcp | ui)
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react.production.js
var require_react_production = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
    var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
    var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
    var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
    var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
    var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
    var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
    var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
    var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
    var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
    var REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition");
    var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
    function getIteratorFn(maybeIterable) {
      if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
      maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
      return "function" === typeof maybeIterable ? maybeIterable : null;
    }
    var ReactNoopUpdateQueue = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    };
    var assign = Object.assign;
    var emptyObject = {};
    function Component(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    Component.prototype.isReactComponent = {};
    Component.prototype.setState = function(partialState, callback) {
      if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, partialState, callback, "setState");
    };
    Component.prototype.forceUpdate = function(callback) {
      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
    };
    function ComponentDummy() {
    }
    ComponentDummy.prototype = Component.prototype;
    function PureComponent(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
    pureComponentPrototype.constructor = PureComponent;
    assign(pureComponentPrototype, Component.prototype);
    pureComponentPrototype.isPureReactComponent = true;
    var isArrayImpl = Array.isArray;
    function noop() {
    }
    var ReactSharedInternals = { H: null, A: null, T: null, S: null };
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    function ReactElement(type, key, props) {
      var refProp = props.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: void 0 !== refProp ? refProp : null,
        props
      };
    }
    function cloneAndReplaceKey(oldElement, newKey) {
      return ReactElement(oldElement.type, newKey, oldElement.props);
    }
    function isValidElement2(object) {
      return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    function escape(key) {
      var escaperLookup = { "=": "=0", ":": "=2" };
      return "$" + key.replace(/[=:]/g, function(match) {
        return escaperLookup[match];
      });
    }
    var userProvidedKeyEscapeRegex = /\/+/g;
    function getElementKey(element, index) {
      return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
    }
    function resolveThenable(thenable) {
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
        default:
          switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
            function(fulfilledValue) {
              "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
            },
            function(error) {
              "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
            }
          )), thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
          }
      }
      throw thenable;
    }
    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
      var type = typeof children;
      if ("undefined" === type || "boolean" === type) children = null;
      var invokeCallback = false;
      if (null === children) invokeCallback = true;
      else
        switch (type) {
          case "bigint":
          case "string":
          case "number":
            invokeCallback = true;
            break;
          case "object":
            switch (children.$$typeof) {
              case REACT_ELEMENT_TYPE:
              case REACT_PORTAL_TYPE:
                invokeCallback = true;
                break;
              case REACT_LAZY_TYPE:
                return invokeCallback = children._init, mapIntoArray(
                  invokeCallback(children._payload),
                  array,
                  escapedPrefix,
                  nameSoFar,
                  callback
                );
            }
        }
      if (invokeCallback)
        return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
          return c;
        })) : null != callback && (isValidElement2(callback) && (callback = cloneAndReplaceKey(
          callback,
          escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
            userProvidedKeyEscapeRegex,
            "$&/"
          ) + "/") + invokeCallback
        )), array.push(callback)), 1;
      invokeCallback = 0;
      var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
      if (isArrayImpl(children))
        for (var i = 0; i < children.length; i++)
          nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if (i = getIteratorFn(children), "function" === typeof i)
        for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
          nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if ("object" === type) {
        if ("function" === typeof children.then)
          return mapIntoArray(
            resolveThenable(children),
            array,
            escapedPrefix,
            nameSoFar,
            callback
          );
        array = String(children);
        throw Error(
          "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return invokeCallback;
    }
    function mapChildren(children, func, context) {
      if (null == children) return children;
      var result = [], count = 0;
      mapIntoArray(children, result, "", "", function(child) {
        return func.call(context, child, count++);
      });
      return result;
    }
    function lazyInitializer(payload) {
      if (-1 === payload._status) {
        var ctor = payload._result, thenable = ctor();
        thenable.then(
          function(moduleObject) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
          },
          function(error) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
          }
        );
        -1 === payload._status && (payload._status = 0, payload._result = thenable);
      }
      if (1 === payload._status) return payload._result.default;
      throw payload._result;
    }
    var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
      if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
        var event = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event)) return;
      } else if ("object" === typeof process && "function" === typeof process.emit) {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    };
    function startTransition(scope) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      currentTransition.types = null !== prevTransition ? prevTransition.types : null;
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
        null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
        "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
      } catch (error) {
        reportGlobalError(error);
      } finally {
        null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    }
    function addTransitionType(type) {
      var transition = ReactSharedInternals.T;
      if (null !== transition) {
        var transitionTypes = transition.types;
        null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
      } else startTransition(addTransitionType.bind(null, type));
    }
    var Children2 = {
      map: mapChildren,
      forEach: function(children, forEachFunc, forEachContext) {
        mapChildren(
          children,
          function() {
            forEachFunc.apply(this, arguments);
          },
          forEachContext
        );
      },
      count: function(children) {
        var n = 0;
        mapChildren(children, function() {
          n++;
        });
        return n;
      },
      toArray: function(children) {
        return mapChildren(children, function(child) {
          return child;
        }) || [];
      },
      only: function(children) {
        if (!isValidElement2(children))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return children;
      }
    };
    exports.Activity = REACT_ACTIVITY_TYPE;
    exports.Children = Children2;
    exports.Component = Component;
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.Profiler = REACT_PROFILER_TYPE;
    exports.PureComponent = PureComponent;
    exports.StrictMode = REACT_STRICT_MODE_TYPE;
    exports.Suspense = REACT_SUSPENSE_TYPE;
    exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
    exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
    exports.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(size) {
        return ReactSharedInternals.H.useMemoCache(size);
      }
    };
    exports.addTransitionType = addTransitionType;
    exports.cache = function(fn) {
      return function() {
        return fn.apply(null, arguments);
      };
    };
    exports.cacheSignal = function() {
      return null;
    };
    exports.cloneElement = function(element, config, children) {
      if (null === element || void 0 === element)
        throw Error(
          "The argument must be a React element, but you passed " + element + "."
        );
      var props = assign({}, element.props), key = element.key;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
      var propName = arguments.length - 2;
      if (1 === propName) props.children = children;
      else if (1 < propName) {
        for (var childArray = Array(propName), i = 0; i < propName; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      return ReactElement(element.type, key, props);
    };
    exports.createContext = function(defaultValue) {
      defaultValue = {
        $$typeof: REACT_CONTEXT_TYPE,
        _currentValue: defaultValue,
        _currentValue2: defaultValue,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      };
      defaultValue.Provider = defaultValue;
      defaultValue.Consumer = {
        $$typeof: REACT_CONSUMER_TYPE,
        _context: defaultValue
      };
      return defaultValue;
    };
    exports.createElement = function(type, config, children) {
      var propName, props = {}, key = null;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
      var childrenLength = arguments.length - 2;
      if (1 === childrenLength) props.children = children;
      else if (1 < childrenLength) {
        for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      if (type && type.defaultProps)
        for (propName in childrenLength = type.defaultProps, childrenLength)
          void 0 === props[propName] && (props[propName] = childrenLength[propName]);
      return ReactElement(type, key, props);
    };
    exports.createRef = function() {
      return { current: null };
    };
    exports.forwardRef = function(render) {
      return { $$typeof: REACT_FORWARD_REF_TYPE, render };
    };
    exports.isValidElement = isValidElement2;
    exports.lazy = function(ctor) {
      return {
        $$typeof: REACT_LAZY_TYPE,
        _payload: { _status: -1, _result: ctor },
        _init: lazyInitializer
      };
    };
    exports.memo = function(type, compare) {
      return {
        $$typeof: REACT_MEMO_TYPE,
        type,
        compare: void 0 === compare ? null : compare
      };
    };
    exports.startTransition = startTransition;
    exports.unstable_useCacheRefresh = function() {
      return ReactSharedInternals.H.useCacheRefresh();
    };
    exports.use = function(usable) {
      return ReactSharedInternals.H.use(usable);
    };
    exports.useActionState = function(action, initialState, permalink) {
      return ReactSharedInternals.H.useActionState(action, initialState, permalink);
    };
    exports.useCallback = function(callback, deps) {
      return ReactSharedInternals.H.useCallback(callback, deps);
    };
    exports.useContext = function(Context) {
      return ReactSharedInternals.H.useContext(Context);
    };
    exports.useDebugValue = function() {
    };
    exports.useDeferredValue = function(value, initialValue) {
      return ReactSharedInternals.H.useDeferredValue(value, initialValue);
    };
    exports.useEffect = function(create, deps) {
      return ReactSharedInternals.H.useEffect(create, deps);
    };
    exports.useEffectEvent = function(callback) {
      return ReactSharedInternals.H.useEffectEvent(callback);
    };
    exports.useId = function() {
      return ReactSharedInternals.H.useId();
    };
    exports.useImperativeHandle = function(ref, create, deps) {
      return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
    };
    exports.useInsertionEffect = function(create, deps) {
      return ReactSharedInternals.H.useInsertionEffect(create, deps);
    };
    exports.useLayoutEffect = function(create, deps) {
      return ReactSharedInternals.H.useLayoutEffect(create, deps);
    };
    exports.useMemo = function(create, deps) {
      return ReactSharedInternals.H.useMemo(create, deps);
    };
    exports.useOptimistic = function(passthrough, reducer) {
      return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
    };
    exports.useReducer = function(reducer, initialArg, init) {
      return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
    };
    exports.useRef = function(initialValue) {
      return ReactSharedInternals.H.useRef(initialValue);
    };
    exports.useState = function(initialState) {
      return ReactSharedInternals.H.useState(initialState);
    };
    exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
      return ReactSharedInternals.H.useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
      );
    };
    exports.useTransition = function() {
      return ReactSharedInternals.H.useTransition();
    };
    exports.version = "19.3.1";
  }
});

// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react.development.js"(exports, module) {
    "use strict";
    "production" !== process.env.NODE_ENV && (function() {
      function defineDeprecationWarning(methodName, info) {
        Object.defineProperty(Component.prototype, methodName, {
          get: function() {
            console.warn(
              "%s(...) is deprecated in plain JavaScript React classes. %s",
              info[0],
              info[1]
            );
          }
        });
      }
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable)
          return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      function warnNoop(publicInstance, callerName) {
        publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
        var warningKey = publicInstance + "." + callerName;
        didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
          callerName,
          publicInstance
        ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
      }
      function Component(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function ComponentDummy() {
      }
      function PureComponent(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function noop() {
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
          case REACT_VIEW_TRANSITION_TYPE:
            return "ViewTransition";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function cloneAndReplaceKey(oldElement, newKey) {
        newKey = ReactElement(
          oldElement.type,
          newKey,
          oldElement.props,
          oldElement._owner,
          oldElement._debugStack,
          oldElement._debugTask
        );
        oldElement._store && (newKey._store.validated = oldElement._store.validated);
        return newKey;
      }
      function validateChildKeys(node) {
        isValidElement2(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement2(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement2(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function escape(key) {
        var escaperLookup = { "=": "=0", ":": "=2" };
        return "$" + key.replace(/[=:]/g, function(match) {
          return escaperLookup[match];
        });
      }
      function getElementKey(element, index) {
        return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
      }
      function resolveThenable(thenable) {
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
          default:
            switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
              function(fulfilledValue) {
                "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
              },
              function(error) {
                "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            )), thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenable.reason;
            }
        }
        throw thenable;
      }
      function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
        var type = typeof children;
        if ("undefined" === type || "boolean" === type) children = null;
        var invokeCallback = false;
        if (null === children) invokeCallback = true;
        else
          switch (type) {
            case "bigint":
            case "string":
            case "number":
              invokeCallback = true;
              break;
            case "object":
              switch (children.$$typeof) {
                case REACT_ELEMENT_TYPE:
                case REACT_PORTAL_TYPE:
                  invokeCallback = true;
                  break;
                case REACT_LAZY_TYPE:
                  return invokeCallback = children._init, mapIntoArray(
                    invokeCallback(children._payload),
                    array,
                    escapedPrefix,
                    nameSoFar,
                    callback
                  );
              }
          }
        if (invokeCallback) {
          invokeCallback = children;
          callback = callback(invokeCallback);
          var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
          isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
            return c;
          })) : null != callback && (isValidElement2(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
            callback,
            escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
              userProvidedKeyEscapeRegex,
              "$&/"
            ) + "/") + childKey
          ), "" !== nameSoFar && null != invokeCallback && isValidElement2(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
          return 1;
        }
        invokeCallback = 0;
        childKey = "" === nameSoFar ? "." : nameSoFar + ":";
        if (isArrayImpl(children))
          for (var i = 0; i < children.length; i++)
            nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if (i = getIteratorFn(children), "function" === typeof i)
          for (i === children.entries && (didWarnAboutMaps || console.warn(
            "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
          ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
            nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if ("object" === type) {
          if ("function" === typeof children.then)
            return mapIntoArray(
              resolveThenable(children),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
          array = String(children);
          throw Error(
            "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return invokeCallback;
      }
      function mapChildren(children, func, context) {
        if (null == children) return children;
        var result = [], count = 0;
        mapIntoArray(children, result, "", "", function(child) {
          return func.call(context, child, count++);
        });
        return result;
      }
      function lazyInitializer(payload) {
        if (-1 === payload._status) {
          var resolveDebugValue = null, rejectDebugValue = null, ioInfo = payload._ioInfo;
          null != ioInfo && (ioInfo.start = ioInfo.end = performance.now(), ioInfo.value = new Promise(function(resolve6, reject) {
            resolveDebugValue = resolve6;
            rejectDebugValue = reject;
          }));
          ioInfo = payload._result;
          var thenable = ioInfo();
          thenable.then(
            function(moduleObject) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 1;
                payload._result = moduleObject;
                var _ioInfo = payload._ioInfo;
                if (null != _ioInfo) {
                  _ioInfo.end = performance.now();
                  var debugValue = null == moduleObject ? void 0 : moduleObject.default;
                  resolveDebugValue(debugValue);
                  _ioInfo.value.status = "fulfilled";
                  _ioInfo.value.value = debugValue;
                }
                void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
              }
            },
            function(error) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 2;
                payload._result = error;
                var _ioInfo2 = payload._ioInfo;
                null != _ioInfo2 && (_ioInfo2.end = performance.now(), _ioInfo2.value.then(noop, noop), rejectDebugValue(error), _ioInfo2.value.status = "rejected", _ioInfo2.value.reason = error);
                void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            }
          );
          ioInfo = payload._ioInfo;
          if (null != ioInfo) {
            var displayName = thenable.displayName;
            "string" === typeof displayName && (ioInfo.name = displayName);
          }
          -1 === payload._status && (payload._status = 0, payload._result = thenable);
        }
        if (1 === payload._status)
          return ioInfo = payload._result, void 0 === ioInfo && console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
            ioInfo
          ), "default" in ioInfo || console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
            ioInfo
          ), ioInfo.default;
        throw payload._result;
      }
      function resolveDispatcher() {
        var dispatcher = ReactSharedInternals.H;
        null === dispatcher && console.error(
          "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
        );
        return dispatcher;
      }
      function releaseAsyncTransition() {
        ReactSharedInternals.asyncTransitions--;
      }
      function startTransition(scope) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        currentTransition.types = null !== prevTransition ? prevTransition.types : null;
        currentTransition._updatedFibers = /* @__PURE__ */ new Set();
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
        } catch (error) {
          reportGlobalError(error);
        } finally {
          null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          )), null !== prevTransition && null !== currentTransition.types && (null !== prevTransition.types && prevTransition.types !== currentTransition.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      }
      function addTransitionType(type) {
        var transition = ReactSharedInternals.T;
        if (null !== transition) {
          var transitionTypes = transition.types;
          null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
        } else
          0 === ReactSharedInternals.asyncTransitions && console.error(
            "addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."
          ), startTransition(addTransitionType.bind(null, type));
      }
      function enqueueTask(task) {
        if (null === enqueueTaskImpl)
          try {
            var requireString = ("require" + Math.random()).slice(0, 7);
            enqueueTaskImpl = (module && module[requireString]).call(
              module,
              "timers"
            ).setImmediate;
          } catch (_err) {
            enqueueTaskImpl = function(callback) {
              false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
              ));
              var channel = new MessageChannel();
              channel.port1.onmessage = callback;
              channel.port2.postMessage(void 0);
            };
          }
        return enqueueTaskImpl(task);
      }
      function aggregateErrors(errors) {
        return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
      }
      function popActScope(prevActQueue, prevActScopeDepth) {
        prevActScopeDepth !== actScopeDepth - 1 && console.error(
          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
        );
        actScopeDepth = prevActScopeDepth;
      }
      function recursivelyFlushAsyncActWork(returnValue, resolve6, reject) {
        var queue = ReactSharedInternals.actQueue;
        if (null !== queue)
          if (0 !== queue.length)
            try {
              flushActQueue(queue);
              enqueueTask(function() {
                return recursivelyFlushAsyncActWork(returnValue, resolve6, reject);
              });
              return;
            } catch (error) {
              ReactSharedInternals.thrownErrors.push(error);
            }
          else ReactSharedInternals.actQueue = null;
        0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve6(returnValue);
      }
      function flushActQueue(queue) {
        if (!isFlushing) {
          isFlushing = true;
          var i = 0;
          try {
            for (; i < queue.length; i++) {
              var callback = queue[i];
              do {
                ReactSharedInternals.didUsePromise = false;
                var continuation = callback(false);
                if (null !== continuation) {
                  if (ReactSharedInternals.didUsePromise) {
                    queue[i] = callback;
                    queue.splice(0, i);
                    return;
                  }
                  callback = continuation;
                } else break;
              } while (1);
            }
            queue.length = 0;
          } catch (error) {
            queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
          } finally {
            isFlushing = false;
          }
        }
      }
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function(publicInstance) {
          warnNoop(publicInstance, "forceUpdate");
        },
        enqueueReplaceState: function(publicInstance) {
          warnNoop(publicInstance, "replaceState");
        },
        enqueueSetState: function(publicInstance) {
          warnNoop(publicInstance, "setState");
        }
      }, assign = Object.assign, emptyObject = {};
      Object.freeze(emptyObject);
      Component.prototype.isReactComponent = {};
      Component.prototype.setState = function(partialState, callback) {
        if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, partialState, callback, "setState");
      };
      Component.prototype.forceUpdate = function(callback) {
        this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
      };
      var deprecatedAPIs = {
        isMounted: [
          "isMounted",
          "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
        ],
        replaceState: [
          "replaceState",
          "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
        ]
      };
      for (fnName in deprecatedAPIs)
        deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
      ComponentDummy.prototype = Component.prototype;
      deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
      deprecatedAPIs.constructor = PureComponent;
      assign(deprecatedAPIs, Component.prototype);
      deprecatedAPIs.isPureReactComponent = true;
      var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = {
        H: null,
        A: null,
        T: null,
        S: null,
        actQueue: null,
        asyncTransitions: 0,
        isBatchingLegacy: false,
        didScheduleLegacyUpdate: false,
        didUsePromise: false,
        thrownErrors: [],
        getCurrentStack: null,
        recentlyCreatedOwnerStacks: 0
      }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      deprecatedAPIs = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(
        deprecatedAPIs,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
        queueMicrotask(function() {
          return queueMicrotask(callback);
        });
      } : enqueueTask;
      deprecatedAPIs = Object.freeze({
        __proto__: null,
        c: function(size) {
          return resolveDispatcher().useMemoCache(size);
        }
      });
      var fnName = {
        map: mapChildren,
        forEach: function(children, forEachFunc, forEachContext) {
          mapChildren(
            children,
            function() {
              forEachFunc.apply(this, arguments);
            },
            forEachContext
          );
        },
        count: function(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        },
        toArray: function(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        },
        only: function(children) {
          if (!isValidElement2(children))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return children;
        }
      };
      exports.Activity = REACT_ACTIVITY_TYPE;
      exports.Children = fnName;
      exports.Component = Component;
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.Profiler = REACT_PROFILER_TYPE;
      exports.PureComponent = PureComponent;
      exports.StrictMode = REACT_STRICT_MODE_TYPE;
      exports.Suspense = REACT_SUSPENSE_TYPE;
      exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
      exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
      exports.__COMPILER_RUNTIME = deprecatedAPIs;
      exports.act = function(callback) {
        var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
        actScopeDepth++;
        var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
        try {
          var result = callback();
        } catch (error) {
          ReactSharedInternals.thrownErrors.push(error);
        }
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        if (null !== result && "object" === typeof result && "function" === typeof result.then) {
          var thenable = result;
          queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
            ));
          });
          return {
            then: function(resolve6, reject) {
              didAwaitActCall = true;
              thenable.then(
                function(returnValue) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  if (0 === prevActScopeDepth) {
                    try {
                      flushActQueue(queue), enqueueTask(function() {
                        return recursivelyFlushAsyncActWork(
                          returnValue,
                          resolve6,
                          reject
                        );
                      });
                    } catch (error$0) {
                      ReactSharedInternals.thrownErrors.push(error$0);
                    }
                    if (0 < ReactSharedInternals.thrownErrors.length) {
                      var _thrownError = aggregateErrors(
                        ReactSharedInternals.thrownErrors
                      );
                      ReactSharedInternals.thrownErrors.length = 0;
                      reject(_thrownError);
                    }
                  } else resolve6(returnValue);
                },
                function(error) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                    ReactSharedInternals.thrownErrors
                  ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                }
              );
            }
          };
        }
        var returnValue$jscomp$0 = result;
        popActScope(prevActQueue, prevActScopeDepth);
        0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
          didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
            "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
          ));
        }), ReactSharedInternals.actQueue = null);
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        return {
          then: function(resolve6, reject) {
            didAwaitActCall = true;
            0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
              return recursivelyFlushAsyncActWork(
                returnValue$jscomp$0,
                resolve6,
                reject
              );
            })) : resolve6(returnValue$jscomp$0);
          }
        };
      };
      exports.addTransitionType = addTransitionType;
      exports.cache = function(fn) {
        return function() {
          return fn.apply(null, arguments);
        };
      };
      exports.cacheSignal = function() {
        return null;
      };
      exports.captureOwnerStack = function() {
        var getCurrentStack = ReactSharedInternals.getCurrentStack;
        return null === getCurrentStack ? null : getCurrentStack();
      };
      exports.cloneElement = function(element, config, children) {
        if (null === element || void 0 === element)
          throw Error(
            "The argument must be a React element, but you passed " + element + "."
          );
        var props = assign({}, element.props), key = element.key, owner = element._owner;
        if (null != config) {
          var JSCompiler_inline_result;
          a: {
            if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
              config,
              "ref"
            ).get) && JSCompiler_inline_result.isReactWarning) {
              JSCompiler_inline_result = false;
              break a;
            }
            JSCompiler_inline_result = void 0 !== config.ref;
          }
          JSCompiler_inline_result && (owner = getOwner());
          hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
          for (propName in config)
            !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
        }
        var propName = arguments.length - 2;
        if (1 === propName) props.children = children;
        else if (1 < propName) {
          JSCompiler_inline_result = Array(propName);
          for (var i = 0; i < propName; i++)
            JSCompiler_inline_result[i] = arguments[i + 2];
          props.children = JSCompiler_inline_result;
        }
        props = ReactElement(
          element.type,
          key,
          props,
          owner,
          element._debugStack,
          element._debugTask
        );
        for (key = 2; key < arguments.length; key++)
          validateChildKeys(arguments[key]);
        return props;
      };
      exports.createContext = function(defaultValue) {
        defaultValue = {
          $$typeof: REACT_CONTEXT_TYPE,
          _currentValue: defaultValue,
          _currentValue2: defaultValue,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        };
        defaultValue.Provider = defaultValue;
        defaultValue.Consumer = {
          $$typeof: REACT_CONSUMER_TYPE,
          _context: defaultValue
        };
        defaultValue._currentRenderer = null;
        defaultValue._currentRenderer2 = null;
        return defaultValue;
      };
      exports.createElement = function(type, config, children) {
        for (var i = 2; i < arguments.length; i++)
          validateChildKeys(arguments[i]);
        var propName;
        i = {};
        var key = null;
        if (null != config)
          for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
          )), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config)
            hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
        var childrenLength = arguments.length - 2;
        if (1 === childrenLength) i.children = children;
        else if (1 < childrenLength) {
          for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
            childArray[_i] = arguments[_i + 2];
          Object.freeze && Object.freeze(childArray);
          i.children = childArray;
        }
        if (type && type.defaultProps)
          for (propName in childrenLength = type.defaultProps, childrenLength)
            void 0 === i[propName] && (i[propName] = childrenLength[propName]);
        key && defineKeyPropWarningGetter(
          i,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        (propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++) ? (childArray = Error.stackTraceLimit, Error.stackTraceLimit = 10, childrenLength = Error("react-stack-top-frame"), Error.stackTraceLimit = childArray) : childrenLength = unknownOwnerDebugStack;
        return ReactElement(
          type,
          key,
          i,
          getOwner(),
          childrenLength,
          propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.createRef = function() {
        var refObject = { current: null };
        Object.seal(refObject);
        return refObject;
      };
      exports.forwardRef = function(render) {
        null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
          "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
        ) : "function" !== typeof render ? console.error(
          "forwardRef requires a render function but was given %s.",
          null === render ? "null" : typeof render
        ) : 0 !== render.length && 2 !== render.length && console.error(
          "forwardRef render functions accept exactly two parameters: props and ref. %s",
          1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
        );
        null != render && null != render.defaultProps && console.error(
          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
        );
        var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
        Object.defineProperty(elementType, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
          }
        });
        return elementType;
      };
      exports.isValidElement = isValidElement2;
      exports.lazy = function(ctor) {
        ctor = { _status: -1, _result: ctor };
        var lazyType = {
          $$typeof: REACT_LAZY_TYPE,
          _payload: ctor,
          _init: lazyInitializer
        }, ioInfo = {
          name: "lazy",
          start: -1,
          end: -1,
          value: null,
          owner: null,
          debugStack: Error("react-stack-top-frame"),
          debugTask: console.createTask ? console.createTask("lazy()") : null
        };
        ctor._ioInfo = ioInfo;
        lazyType._debugInfo = [{ awaited: ioInfo }];
        return lazyType;
      };
      exports.memo = function(type, compare) {
        null == type && console.error(
          "memo: The first argument must be a component. Instead received: %s",
          null === type ? "null" : typeof type
        );
        compare = {
          $$typeof: REACT_MEMO_TYPE,
          type,
          compare: void 0 === compare ? null : compare
        };
        var ownName;
        Object.defineProperty(compare, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
          }
        });
        return compare;
      };
      exports.startTransition = startTransition;
      exports.unstable_useCacheRefresh = function() {
        return resolveDispatcher().useCacheRefresh();
      };
      exports.use = function(usable) {
        return resolveDispatcher().use(usable);
      };
      exports.useActionState = function(action, initialState, permalink) {
        return resolveDispatcher().useActionState(
          action,
          initialState,
          permalink
        );
      };
      exports.useCallback = function(callback, deps) {
        return resolveDispatcher().useCallback(callback, deps);
      };
      exports.useContext = function(Context) {
        var dispatcher = resolveDispatcher();
        Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
        );
        return dispatcher.useContext(Context);
      };
      exports.useDebugValue = function(value, formatterFn) {
        return resolveDispatcher().useDebugValue(value, formatterFn);
      };
      exports.useDeferredValue = function(value, initialValue) {
        return resolveDispatcher().useDeferredValue(value, initialValue);
      };
      exports.useEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useEffect(create, deps);
      };
      exports.useEffectEvent = function(callback) {
        return resolveDispatcher().useEffectEvent(callback);
      };
      exports.useId = function() {
        return resolveDispatcher().useId();
      };
      exports.useImperativeHandle = function(ref, create, deps) {
        return resolveDispatcher().useImperativeHandle(ref, create, deps);
      };
      exports.useInsertionEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useInsertionEffect(create, deps);
      };
      exports.useLayoutEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useLayoutEffect(create, deps);
      };
      exports.useMemo = function(create, deps) {
        return resolveDispatcher().useMemo(create, deps);
      };
      exports.useOptimistic = function(passthrough, reducer) {
        return resolveDispatcher().useOptimistic(passthrough, reducer);
      };
      exports.useReducer = function(reducer, initialArg, init) {
        return resolveDispatcher().useReducer(reducer, initialArg, init);
      };
      exports.useRef = function(initialValue) {
        return resolveDispatcher().useRef(initialValue);
      };
      exports.useState = function(initialState) {
        return resolveDispatcher().useState(initialState);
      };
      exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
        return resolveDispatcher().useSyncExternalStore(
          subscribe,
          getSnapshot,
          getServerSnapshot
        );
      };
      exports.useTransition = function() {
        return resolveDispatcher().useTransition();
      };
      exports.version = "19.3.1";
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }
});

// node_modules/.pnpm/react@19.3.1/node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_production();
    } else {
      module.exports = require_react_development();
    }
  }
});

// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js
var require_react_jsx_runtime_production = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    function jsxProd(type, config, maybeKey) {
      var key = null;
      void 0 !== maybeKey && (key = "" + maybeKey);
      void 0 !== config.key && (key = "" + config.key);
      if ("key" in config) {
        maybeKey = {};
        for (var propName in config)
          "key" !== propName && (maybeKey[propName] = config[propName]);
      } else maybeKey = config;
      config = maybeKey.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: void 0 !== config ? config : null,
        props: maybeKey
      };
    }
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsx = jsxProd;
    exports.jsxs = jsxProd;
  }
});

// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
    "use strict";
    "production" !== process.env.NODE_ENV && (function() {
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
          case REACT_VIEW_TRANSITION_TYPE:
            return "ViewTransition";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children)
          if (isStaticChildren)
            if (isArrayImpl(children)) {
              for (isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)
                validateChildKeys(children[isStaticChildren]);
              Object.freeze && Object.freeze(children);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
          children = getComponentNameFromType(type);
          var keys = Object.keys(config).filter(function(k) {
            return "key" !== k;
          });
          isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
          didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error(
            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
            isStaticChildren,
            children,
            keys,
            children
          ), didWarnAboutKeySpread[children + isStaticChildren] = true);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
          maybeKey = {};
          for (var propName in config)
            "key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(
          maybeKey,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        return ReactElement(
          type,
          children,
          maybeKey,
          getOwner(),
          debugStack,
          debugTask
        );
      }
      function validateChildKeys(node) {
        isValidElement2(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement2(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement2(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      var React = require_react(), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      React = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(
        React,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutKeySpread = {};
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.jsx = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          false,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.jsxs = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          true,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
    })();
  }
});

// node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_jsx_runtime_production();
    } else {
      module.exports = require_react_jsx_runtime_development();
    }
  }
});

// src/cli/index.ts
import { readFileSync } from "node:fs";
import { mkdir as mkdir4, readFile as readFile6, writeFile as writeFile4 } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname as dirname6, join as join7, resolve as resolve5 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";

// src/core/io.ts
import { mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
var workspaceLocks = /* @__PURE__ */ new Map();
async function withWorkspaceLock(workspaceRoot, fn) {
  const key = resolve(workspaceRoot);
  const previous = workspaceLocks.get(key) ?? Promise.resolve();
  const next = previous.catch(() => void 0).then(fn);
  workspaceLocks.set(key, next);
  try {
    return await next;
  } finally {
    if (workspaceLocks.get(key) === next) {
      workspaceLocks.delete(key);
    }
  }
}
async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}
function resolveWithinWorkspace(workspaceRoot, targetPath) {
  const root = resolve(workspaceRoot);
  const resolved = resolve(root, targetPath);
  const rel = relative(root, resolved);
  if (rel.startsWith("..") || isAbsolute(rel)) {
    throw new Error(`\u8DEF\u5F84\u8D8A\u754C\uFF1A${targetPath} \u4E0D\u5728\u5F53\u524D\u5DE5\u4F5C\u533A (${root}) \u5185\u3002`);
  }
  return resolved;
}
function stripUndefinedDeep(value) {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item));
  }
  if (value !== null && typeof value === "object") {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        if (v !== void 0) {
          out[k] = stripUndefinedDeep(v);
        }
      }
      return out;
    }
  }
  return value;
}
async function atomicWriteFile(targetPath, content) {
  const dir = dirname(targetPath);
  await mkdir(dir, { recursive: true });
  const tmpPath = join(dir, `.${randomBytes(6).toString("hex")}.tmp`);
  try {
    await writeFile(tmpPath, content);
    await rename(tmpPath, targetPath);
  } catch (error) {
    await rm(tmpPath, { force: true }).catch(() => void 0);
    throw error;
  }
}
async function atomicMoveDir(tempDir, targetDir) {
  await mkdir(dirname(targetDir), { recursive: true });
  await rename(tempDir, targetDir);
}
function careerPaths(workspaceRoot) {
  const root = resolve(workspaceRoot);
  const careerDir = join(root, "career");
  return {
    root,
    careerDir,
    profilePath: join(careerDir, "profile.yml"),
    experiencesDir: join(careerDir, "experiences"),
    preferencesPath: join(careerDir, "preferences.md"),
    campusKnowledgeDir: join(careerDir, "campus-knowledge"),
    jobsDir: join(careerDir, "jobs"),
    jobsCsvPath: join(careerDir, "jobs", "jobs.csv"),
    dossiersDir: join(careerDir, "jobs", "dossiers"),
    resumesDir: join(careerDir, "resumes"),
    applicationsDir: join(careerDir, "applications")
  };
}
async function ensureCareerWorkspace(workspaceRoot) {
  const p = careerPaths(workspaceRoot);
  await Promise.all([
    mkdir(p.experiencesDir, { recursive: true }),
    mkdir(p.dossiersDir, { recursive: true }),
    mkdir(p.resumesDir, { recursive: true }),
    mkdir(p.applicationsDir, { recursive: true })
  ]);
  return p;
}
function localTodayIso(date = /* @__PURE__ */ new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function sanitizeSlug(input, fallback = "item") {
  const cleaned = input.trim().toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return cleaned.slice(0, 64) || fallback;
}

// src/core/jobs.ts
import { readFile as readFile3 } from "node:fs/promises";
import { createHash as createHash2 } from "node:crypto";
import { dirname as dirname3, join as join4, resolve as resolve2 } from "node:path";

// src/core/csv.ts
var JOBS_CSV_HEADERS = [
  "job_key",
  "company",
  "batch",
  "role",
  "location",
  "source_url",
  "verified_at",
  "availability",
  "assessment",
  "stage",
  "followed",
  "deadline",
  "follow_up_on",
  "next_action"
];
function parseCsvRows(raw) {
  const text = raw.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.length > 0));
}
function parseCsvObjects(raw) {
  const rows = parseCsvRows(raw);
  if (rows.length === 0) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const record = {};
    headers.forEach((header, idx) => {
      if (header) {
        record[header] = cells[idx] ?? "";
      }
    });
    return record;
  });
}
function escapeCsvCell(value) {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}
function serializeCsvObjects(headers, rows) {
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsvCell(row[h] ?? "")).join(","));
  }
  return `${lines.join("\n")}
`;
}

// src/core/job-types.ts
var STAGE_RANK = {
  exploring: 0,
  preparing: 1,
  applied: 2,
  interview: 3,
  offer: 4,
  rejected: 4,
  withdrawn: 4
};
var VALID_AVAILABILITIES = /* @__PURE__ */ new Set(["unknown", "open", "closed"]);
var VALID_STAGES = /* @__PURE__ */ new Set([
  "exploring",
  "preparing",
  "applied",
  "interview",
  "offer",
  "rejected",
  "withdrawn"
]);
function jobFromCsvRow(row) {
  const availRaw = (row.availability ?? "").trim().toLowerCase();
  const stageRaw = (row.stage ?? "").trim().toLowerCase();
  const followedRaw = (row.followed ?? "").trim().toLowerCase();
  return {
    job_key: (row.job_key ?? "").trim(),
    company: (row.company ?? "").trim(),
    batch: (row.batch ?? "").trim(),
    role: (row.role ?? "").trim(),
    location: (row.location ?? "").trim(),
    source_url: (row.source_url ?? "").trim(),
    verified_at: (row.verified_at ?? "").trim(),
    availability: VALID_AVAILABILITIES.has(availRaw) ? availRaw : "unknown",
    assessment: (row.assessment ?? "").trim(),
    stage: VALID_STAGES.has(stageRaw) ? stageRaw : "exploring",
    followed: followedRaw === "true" || followedRaw === "1" || followedRaw === "yes",
    deadline: (row.deadline ?? "").trim(),
    follow_up_on: (row.follow_up_on ?? "").trim(),
    next_action: (row.next_action ?? "").trim()
  };
}
function jobToCsvRow(job) {
  return {
    job_key: job.job_key,
    company: job.company,
    batch: job.batch,
    role: job.role,
    location: job.location,
    source_url: job.source_url,
    verified_at: job.verified_at,
    availability: job.availability,
    assessment: job.assessment,
    stage: job.stage,
    followed: job.followed ? "true" : "false",
    deadline: job.deadline,
    follow_up_on: job.follow_up_on,
    next_action: job.next_action
  };
}

// src/core/applications.ts
import { copyFile, mkdir as mkdir2, readdir, readFile as readFile2, rm as rm2, writeFile as writeFile2 } from "node:fs/promises";
import { randomBytes as randomBytes2 } from "node:crypto";
import { join as join3 } from "node:path";

// src/core/evidence.ts
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, dirname as dirname2, join as join2 } from "node:path";

// src/resume/schema.ts
import { parseDocument } from "yaml";
var VALID_SECTION_TYPES = /* @__PURE__ */ new Set([
  "work",
  "education",
  "projects",
  "skills",
  "certificates",
  "langAndInterests",
  "awards"
]);
var VALID_LANGUAGES = /* @__PURE__ */ new Set([
  "en",
  "zh-hans",
  "zh-hant-hk",
  "zh-hant-tw",
  "es",
  "fr",
  "no"
]);
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validateResumeDocument(data) {
  const issues = [];
  if (!isRecord(data)) {
    return {
      ok: false,
      issues: [{ path: "/", message: "\u7B80\u5386 YAML \u6839\u8282\u70B9\u5FC5\u987B\u662F\u5BF9\u8C61 (mapping)\u3002" }]
    };
  }
  const schema = data.schema;
  if (!isRecord(schema) || String(schema.version) !== "1.0") {
    issues.push({ path: "/schema/version", message: '\u7F3A\u5C11\u6216\u4E0D\u652F\u6301 schema.version\uFF08\u4EC5\u652F\u6301 "1.0"\uFF09\u3002' });
  }
  const docMeta = data.document;
  if (!isRecord(docMeta) || typeof docMeta.language !== "string" || !VALID_LANGUAGES.has(docMeta.language)) {
    issues.push({
      path: "/document/language",
      message: '\u7F3A\u5C11\u6216\u4E0D\u652F\u6301 document.language\uFF08\u4F8B\u5982 "zh-hans" \u6216 "en"\uFF09\u3002'
    });
  }
  const basics = data.basics;
  if (!isRecord(basics) || typeof basics.name !== "string" || !basics.name.trim()) {
    issues.push({ path: "/basics/name", message: "\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5 basics.name\u3002" });
  } else if (basics.summary !== void 0 && typeof basics.summary !== "string" && !Array.isArray(basics.summary)) {
    issues.push({ path: "/basics/summary", message: "basics.summary \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6216\u5B57\u7B26\u4E32\u6570\u7EC4\u3002" });
  }
  const sections = data.sections;
  if (!Array.isArray(sections)) {
    issues.push({ path: "/sections", message: "\u7F3A\u5C11\u5FC5\u586B\u6570\u7EC4 sections\u3002" });
  } else {
    sections.forEach((sec, si) => {
      if (!isRecord(sec)) {
        issues.push({ path: `/sections/${si}`, message: `sections[${si}] \u5FC5\u987B\u662F\u5BF9\u8C61\u3002` });
        return;
      }
      if (typeof sec.id !== "string" || !sec.id.trim()) {
        issues.push({ path: `/sections/${si}/id`, message: `sections[${si}].id \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32\u3002` });
      }
      if (typeof sec.type !== "string" || !VALID_SECTION_TYPES.has(sec.type)) {
        issues.push({
          path: `/sections/${si}/type`,
          message: `sections[${si}].type \u4E0D\u53D7\u652F\u6301\uFF1A${String(sec.type)}\u3002`
        });
        return;
      }
      if (sec.type === "langAndInterests") {
        if (!Array.isArray(sec.languages) && !Array.isArray(sec.interests)) {
          issues.push({
            path: `/sections/${si}`,
            message: `sections[${si}] (langAndInterests) \u9700\u5305\u542B languages \u6216 interests \u6570\u7EC4\u3002`
          });
        }
      } else if (!Array.isArray(sec.items)) {
        issues.push({
          path: `/sections/${si}/items`,
          message: `sections[${si}].items \u5FC5\u987B\u662F\u6570\u7EC4\u3002`
        });
      } else {
        sec.items.forEach((item, ii) => {
          if (!isRecord(item)) {
            issues.push({ path: `/sections/${si}/items/${ii}`, message: `items[${ii}] \u5FC5\u987B\u662F\u5BF9\u8C61\u3002` });
            return;
          }
          if (item.summary !== void 0 && !Array.isArray(item.summary)) {
            issues.push({
              path: `/sections/${si}/items/${ii}/summary`,
              message: `summary \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4\u3002`
            });
          }
        });
      }
    });
  }
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, document: data };
}
function parseResumeYaml(rawYaml) {
  if (!rawYaml.trim()) {
    return { ok: false, issues: [{ path: "/", message: "\u7B80\u5386\u6587\u4EF6\u4E3A\u7A7A\u3002" }] };
  }
  const yamlDoc = parseDocument(rawYaml);
  if (yamlDoc.errors.length > 0) {
    return {
      ok: false,
      issues: yamlDoc.errors.map((err) => ({
        path: "/",
        message: err.message,
        line: err.linePos?.[0]?.line
      }))
    };
  }
  return validateResumeDocument(yamlDoc.toJSON());
}

// src/resume/pointers.ts
function makeBasicsSummaryPointer(rawBulletIndex) {
  return `/basics/summary/${rawBulletIndex}`;
}
function makeBulletPointer(rawSectionIndex, rawItemIndex, rawBulletIndex) {
  return `/sections/${rawSectionIndex}/items/${rawItemIndex}/summary/${rawBulletIndex}`;
}
function getItemLabel(sectionType, item) {
  if (sectionType === "work" || sectionType === "projects" || sectionType === "awards") {
    return typeof item.name === "string" ? item.name : void 0;
  }
  if (sectionType === "education") {
    return typeof item.institution === "string" ? item.institution : void 0;
  }
  return void 0;
}
function enumerateVisibleBullets(doc) {
  const entries = [];
  if (Array.isArray(doc.basics.summary)) {
    doc.basics.summary.forEach((text, bi) => {
      if (typeof text === "string" && text.length > 0) {
        entries.push({
          pointer: makeBasicsSummaryPointer(bi),
          text,
          sectionId: "basics",
          sectionType: "basics",
          itemName: doc.basics.name,
          rawSectionIndex: -1,
          rawItemIndex: -1,
          rawBulletIndex: bi
        });
      }
    });
  } else if (typeof doc.basics.summary === "string" && doc.basics.summary.length > 0) {
    entries.push({
      pointer: "/basics/summary",
      text: doc.basics.summary,
      sectionId: "basics",
      sectionType: "basics",
      itemName: doc.basics.name,
      rawSectionIndex: -1,
      rawItemIndex: -1,
      rawBulletIndex: 0
    });
  }
  doc.sections.forEach((section, si) => {
    if (section.visible === false) return;
    if (section.type === "langAndInterests" || section.type === "skills" || section.type === "certificates") {
      return;
    }
    section.items.forEach((item, ii) => {
      if (item.visible === false) return;
      const summary = item.summary;
      if (!Array.isArray(summary)) return;
      const itemRecord = item;
      const itemName = getItemLabel(section.type, itemRecord);
      const itemId = typeof item.id === "string" ? item.id : void 0;
      summary.forEach((text, bi) => {
        if (typeof text === "string" && text.length > 0) {
          entries.push({
            pointer: makeBulletPointer(si, ii, bi),
            text,
            sectionId: section.id,
            sectionType: section.type,
            itemName,
            itemId,
            rawSectionIndex: si,
            rawItemIndex: ii,
            rawBulletIndex: bi
          });
        }
      });
    });
  });
  return entries;
}

// src/resume/templates.ts
var classic = {
  id: "classic",
  label: "Classic",
  description: "ATS-friendly single-column layout with full-width section rules and compact metadata.",
  colors: {
    name: "#000000",
    sectionHead: "#000000",
    entry: "#111111",
    body: "#333333",
    meta: "#666666",
    subtle: "#999999",
    rule: "#000000",
    ruleLight: "#CCCCCC"
  },
  header: {
    layout: "split",
    nameScale: 1,
    nameWeight: 700,
    contactMaxWidth: "50%",
    socialSeparator: " \xB7 "
  },
  section: {
    mode: "underline",
    uppercase: true,
    letterSpacing: "0.22em",
    fontWeight: 700,
    ruleThickness: 1
  },
  entry: {
    titleWeight: 600,
    subtitleItalic: true,
    subtitleWeight: 400
  },
  keywords: {
    separator: " \xB7 "
  },
  bullet: {
    marker: "\u2022"
  },
  skill: {
    labelWidth: 196
  }
};
var modern = {
  id: "modern",
  label: "Modern",
  description: "Restrained product-oriented layout with stacked contact details, stronger hierarchy, and partial section rules.",
  colors: {
    name: "#0F172A",
    sectionHead: "#1E3A5F",
    entry: "#111827",
    body: "#273444",
    meta: "#52606D",
    subtle: "#7B8794",
    rule: "#93A4B8",
    ruleLight: "#D7DEE7"
  },
  header: {
    layout: "stacked",
    nameScale: 1.08,
    nameWeight: 750,
    contactMaxWidth: "100%",
    socialSeparator: "  \xB7  "
  },
  section: {
    mode: "inline-rule",
    uppercase: false,
    letterSpacing: "0.06em",
    fontWeight: 700,
    ruleThickness: 1
  },
  entry: {
    titleWeight: 700,
    subtitleItalic: false,
    subtitleWeight: 500
  },
  keywords: {
    separator: " \xB7 "
  },
  bullet: {
    marker: "\u2013"
  },
  skill: {
    labelWidth: 176
  }
};
var RESUME_TEMPLATES = {
  classic,
  modern
};
function resolveResumeTemplateId(raw) {
  const value = raw?.trim().toLowerCase();
  if (value === "modern" || value === "product") return "modern";
  if (value === "classic" || value === "jake" || value === "corporate" || value === "engineering") {
    return "classic";
  }
  return "modern";
}
function getResumeTemplate(id) {
  return RESUME_TEMPLATES[id ?? "modern"];
}

// src/resume/layout.ts
var Paper = {
  /** A4 width in CSS px at 96dpi (210mm). */
  widthPx: 794,
  /** A4 height in CSS px at 96dpi (297mm). */
  heightPx: 1123,
  /** Default page margin in CSS px (~12.7mm). */
  marginPx: 48
};
function usablePageHeight(marginPx = Paper.marginPx) {
  return Paper.heightPx - marginPx * 2;
}
function scalePx(base, scale) {
  return Math.round(base * scale * 2) / 2;
}
function scaleLine(base, scale) {
  return Math.round(base * scale * 100) / 100;
}
var DEFAULT_LAYOUT_OPTIONS = {
  enabled: false,
  spacingScale: 1.12,
  fontScale: 1.1,
  lineHeightScale: 1.09,
  bulletGapScale: 1.1,
  pageMarginPx: 48,
  marginPx: 48
};
var COMPACT_LAYOUT_OPTIONS = {
  enabled: true,
  spacingScale: 0.92,
  fontScale: 1,
  lineHeightScale: 1,
  bulletGapScale: 0.92,
  pageMarginPx: 40,
  marginPx: 40
};
var AIRY_LAYOUT_OPTIONS = {
  enabled: true,
  spacingScale: 1.2,
  fontScale: 1.12,
  lineHeightScale: 1.12,
  bulletGapScale: 1.18,
  pageMarginPx: 52,
  marginPx: 52
};
var LAYOUT_PRESETS = {
  compact: COMPACT_LAYOUT_OPTIONS,
  balanced: DEFAULT_LAYOUT_OPTIONS,
  airy: AIRY_LAYOUT_OPTIONS
};
function applyLayoutPreset(presetId) {
  const preset = LAYOUT_PRESETS[presetId] ?? DEFAULT_LAYOUT_OPTIONS;
  return { ...preset };
}
var TypographyBaseline = {
  font: {
    name: 22,
    headline: 10.5,
    sectionHead: 9.5,
    entryTitle: 10.5,
    body: 9.5,
    meta: 9
  },
  lineHeight: 1.45,
  sectionGap: 14,
  entryGap: 8,
  bulletMarginBottom: 2,
  continuationPaddingTop: 8
};
function resolveLayoutTokens(options = DEFAULT_LAYOUT_OPTIONS) {
  const s = Math.max(0.7, Math.min(1.3, options.spacingScale));
  const fontScale = Math.max(0.85, Math.min(1.15, options.fontScale ?? DEFAULT_LAYOUT_OPTIONS.fontScale));
  const lineHeightScale = Math.max(
    0.9,
    Math.min(1.2, options.lineHeightScale ?? DEFAULT_LAYOUT_OPTIONS.lineHeightScale)
  );
  const bulletGapScale = Math.max(
    0.7,
    Math.min(1.3, options.bulletGapScale ?? DEFAULT_LAYOUT_OPTIONS.bulletGapScale)
  );
  const marginPx = options.pageMarginPx ?? options.marginPx ?? Paper.marginPx;
  return {
    page: {
      widthPx: Paper.widthPx,
      heightPx: Paper.heightPx,
      marginPx,
      usableHeightPx: usablePageHeight(marginPx)
    },
    font: {
      name: scalePx(TypographyBaseline.font.name, fontScale),
      headline: scalePx(TypographyBaseline.font.headline, fontScale),
      sectionHead: scalePx(TypographyBaseline.font.sectionHead, fontScale),
      entryTitle: scalePx(TypographyBaseline.font.entryTitle, fontScale),
      body: scalePx(TypographyBaseline.font.body, fontScale),
      meta: scalePx(TypographyBaseline.font.meta, fontScale)
    },
    lineHeight: scaleLine(TypographyBaseline.lineHeight, lineHeightScale),
    sectionGap: Math.round(TypographyBaseline.sectionGap * s),
    entryGap: Math.round(TypographyBaseline.entryGap * s),
    bulletMarginBottom: Number((TypographyBaseline.bulletMarginBottom * bulletGapScale).toFixed(2)),
    continuationPaddingTop: Math.round(TypographyBaseline.continuationPaddingTop * s)
  };
}

// src/resume/compiler.ts
function getFontFamily(doc, langOverride) {
  const lang = langOverride ?? doc.document.language;
  if (lang === "zh-hans" || lang === "zh-hant-hk" || lang === "zh-hant-tw" || lang.startsWith("zh")) {
    return "'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
  }
  return "'Inter', system-ui, -apple-system, sans-serif";
}
function getDefaultSectionTitle(section, lang) {
  const isZH = lang.startsWith("zh");
  switch (section.type) {
    case "work":
      return isZH ? "\u5DE5\u4F5C\u7ECF\u5386" : "Experience";
    case "education":
      return isZH ? "\u6559\u80B2\u80CC\u666F" : "Education";
    case "projects":
      return isZH ? "\u9879\u76EE\u7ECF\u5386" : "Projects";
    case "skills":
      return isZH ? "\u6280\u672F\u6280\u80FD" : "Skills";
    case "certificates":
      return isZH ? "\u8BC1\u4E66\u8D44\u8D28" : "Certifications";
    case "langAndInterests":
      return isZH ? "\u8BED\u8A00\u4E0E\u5174\u8DA3" : "Languages & Interests";
    case "awards":
      return isZH ? "\u83B7\u5956\u8363\u8A89" : "Awards";
  }
}
function buildBulletItems(summary, rawSectionIndex, rawItemIndex) {
  if (!Array.isArray(summary)) return [];
  return summary.map((text, rawBulletIndex) => ({
    text,
    pointer: makeBulletPointer(rawSectionIndex, rawItemIndex, rawBulletIndex)
  }));
}
function compileSection(section, rawSectionIndex, lang) {
  if (section.visible === false) return null;
  const title = section.title ?? getDefaultSectionTitle(section, lang);
  switch (section.type) {
    case "work": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `work-${rawItemIndex}`,
          title: item.name,
          subtitle: item.position,
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: item.keywords ?? []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 9, entries };
    }
    case "education": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `edu-${rawItemIndex}`,
          title: item.institution,
          subtitle: `${item.degree} \xB7 ${item.area}`,
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 6, entries };
    }
    case "projects": {
      const entries = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `proj-${rawItemIndex}`,
          title: item.name,
          subtitle: item.description ?? "",
          startDate: item.startDate,
          endDate: item.endDate,
          bullets: bulletItems.map((b) => b.text),
          bulletItems,
          keywords: item.keywords ?? []
        };
      });
      return { id: section.id, title, variant: "entries", gap: 9, entries };
    }
    case "skills": {
      const skills = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => ({
        id: item.id ?? `skill-${rawItemIndex}`,
        name: item.name,
        level: item.level ?? "",
        keywords: item.keywords ?? []
      }));
      return { id: section.id, title, variant: "skills", skills };
    }
    case "certificates": {
      const certificates = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => ({
        id: item.id ?? `cert-${rawItemIndex}`,
        name: item.name,
        issuer: item.issuer,
        date: item.date
      }));
      return { id: section.id, title, variant: "certificates", certificates };
    }
    case "awards": {
      const awards = section.items.map((item, rawItemIndex) => ({ item, rawItemIndex })).filter(({ item }) => item.visible !== false).map(({ item, rawItemIndex }) => {
        const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex);
        return {
          id: item.id ?? `award-${rawItemIndex}`,
          name: item.name,
          awarder: item.awarder,
          date: item.date,
          bullets: bulletItems.map((b) => b.text),
          bulletItems
        };
      });
      return { id: section.id, title, variant: "awards", awards };
    }
    case "langAndInterests": {
      const rows = [
        ...(section.languages ?? []).map((langItem, idx) => ({
          id: langItem.id ?? `lang-${idx}`,
          label: langItem.language,
          value: langItem.fluency
        })),
        ...(section.interests ?? []).map((interest, idx) => ({
          id: interest.id ?? `interest-${idx}`,
          label: interest.name,
          value: (interest.keywords ?? []).join(" \xB7 ")
        }))
      ];
      return { id: section.id, title, variant: "langAndInterests", rows };
    }
  }
}
function compileResumeDocument(doc) {
  const lang = doc.document.language;
  const templateId = resolveResumeTemplateId(doc.layout?.template);
  const fontFamily = doc.layout?.typography?.fontFamily ?? getFontFamily(doc, lang);
  const summaryItems = Array.isArray(doc.basics.summary) ? doc.basics.summary.map((text, idx) => ({
    text,
    pointer: makeBasicsSummaryPointer(idx)
  })) : typeof doc.basics.summary === "string" && doc.basics.summary.length > 0 ? [{ text: doc.basics.summary, pointer: "/basics/summary" }] : [];
  const profiles = doc.basics.profiles ?? doc.profiles ?? [];
  const contactLinks = [
    ...doc.basics.email ? [{ label: doc.basics.email, url: `mailto:${doc.basics.email}` }] : [],
    ...doc.basics.url ? [{ label: doc.basics.url, url: doc.basics.url }] : []
  ];
  const indexedCompiled = doc.sections.map((section, rawSectionIndex) => ({
    section,
    rawSectionIndex,
    compiled: compileSection(section, rawSectionIndex, lang)
  })).filter((entry) => entry.compiled !== null);
  let orderedSections;
  if (Array.isArray(doc.order) && doc.order.length > 0) {
    const orderRank = /* @__PURE__ */ new Map();
    doc.order.forEach((key, idx) => {
      if (key !== "basics") orderRank.set(key, idx);
    });
    orderedSections = [...indexedCompiled].sort((a, b) => {
      const ra = orderRank.get(a.section.id) ?? orderRank.get(a.section.type) ?? Number.MAX_SAFE_INTEGER;
      const rb = orderRank.get(b.section.id) ?? orderRank.get(b.section.type) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb || a.rawSectionIndex - b.rawSectionIndex;
    }).map((entry) => entry.compiled);
  } else {
    orderedSections = indexedCompiled.map((entry) => entry.compiled);
  }
  return {
    lang,
    templateId,
    documentTitle: doc.document.title,
    fontFamily,
    header: {
      name: doc.basics.name,
      photo: doc.basics.photo,
      headline: doc.basics.headline ?? "",
      contactLine1: doc.basics.phone ?? "",
      contactLine2: doc.basics.email ?? "",
      contactLinks,
      summary: summaryItems.map((b) => b.text),
      summaryItems,
      socialLinks: profiles.map((p) => ({
        label: p.username || p.network,
        url: p.url
      }))
    },
    sections: orderedSections
  };
}

// src/resume/paginate-pack.ts
var USABLE_HEIGHT = usablePageHeight();

// src/resume/PaginatedPaper.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);

// src/resume/format-date.ts
var EN_MONTHS = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12
};
function parseDateParts(raw) {
  if (!raw) return null;
  const s = raw.trim();
  const isoMatch = s.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
  if (isoMatch) {
    return {
      year: +isoMatch[1],
      month: +isoMatch[2],
      day: isoMatch[3] ? +isoMatch[3] : void 0
    };
  }
  const zhMatch = s.match(/^(\d{4})年(\d{1,2})月(?:(\d{1,2})[日号])?$/);
  if (zhMatch) {
    return {
      year: +zhMatch[1],
      month: +zhMatch[2],
      day: zhMatch[3] ? +zhMatch[3] : void 0
    };
  }
  if (/^\d{4}$/.test(s)) return { year: +s };
  const enMatch = s.match(/^([A-Za-z]+)\s+(?:(\d{1,2}),?\s+)?(\d{4})$/);
  if (enMatch) {
    const month = EN_MONTHS[enMatch[1].toLowerCase().slice(0, 3)];
    if (month) {
      return {
        year: +enMatch[3],
        month,
        day: enMatch[2] ? +enMatch[2] : void 0
      };
    }
  }
  return null;
}
function isChineseLang(lang) {
  return lang.startsWith("zh");
}
function pad2(value) {
  return String(value).padStart(2, "0");
}
function formatDate(raw, lang) {
  if (raw == null) return "";
  const s = String(raw).trim();
  if (!s) return "";
  if (!isChineseLang(lang)) return s;
  const parts = parseDateParts(s);
  if (!parts) return s;
  let result = String(parts.year);
  if (parts.month != null) {
    result += "." + pad2(parts.month);
    if (parts.day != null) {
      result += "." + pad2(parts.day);
    }
  }
  return result;
}
function formatDateRange(start, end, lang) {
  const s = formatDate(start, lang);
  if (!s) return "";
  if (!end) {
    return `${s} \u2013 ${isChineseLang(lang) ? "\u81F3\u4ECA" : "Present"}`;
  }
  const e = formatDate(end, lang);
  if (!e || e === s) return s;
  return `${s} \u2013 ${e}`;
}

// src/resume/inline-md.ts
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function isSafeHref(rawUrl) {
  const trimmed = rawUrl.trim();
  return /^(?:https?:\/\/|mailto:)/i.test(trimmed);
}
function renderInlineMd(text) {
  let out = escapeHtml(text);
  const codeTokens = [];
  out = out.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${code}</code>`);
    return `\0CODE${idx}\0`;
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
    const unescapedUrl = url.replaceAll("&amp;", "&");
    if (!isSafeHref(unescapedUrl)) {
      return label;
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_\n]+?)__/g, "<strong>$1</strong>");
  out = out.replace(/~~([^~\n]+?)~~/g, "<del>$1</del>");
  out = out.replace(/(^|[^~])~(?!~)([^~\n]+?)~(?!~)/g, "$1<del>$2</del>");
  out = out.replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)] ?? "");
  return out;
}

// src/resume/resume-parts.ts
function isSafeImageSrc(rawUrl) {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  return /^https?:\/\//i.test(trimmed) || /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,/i.test(trimmed);
}
function buildHeaderContactParts(header) {
  const parts = [];
  const seen = /* @__PURE__ */ new Set();
  const pushUnique = (label, href) => {
    const cleanLabel = label.trim();
    if (!cleanLabel) return;
    const key = `${cleanLabel}\0${href ?? ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    const safe = href && isSafeHref(href) ? href.trim() : void 0;
    parts.push(safe ? { label: cleanLabel, href: safe } : { label: cleanLabel });
  };
  if (header.contactLine1) {
    pushUnique(header.contactLine1);
  }
  if (header.contactLinks.length > 0) {
    for (const link of header.contactLinks) {
      pushUnique(link.label, link.url);
    }
  } else if (header.contactLine2) {
    pushUnique(header.contactLine2, `mailto:${header.contactLine2}`);
  }
  for (const social of header.socialLinks) {
    pushUnique(social.label, social.url);
  }
  return parts;
}

// src/resume/ResumeRenderer.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// src/resume/export-print-html.ts
function buildStandalonePrintHtml(model, layout = DEFAULT_LAYOUT_OPTIONS) {
  const template = getResumeTemplate(model.templateId);
  const tokens = resolveLayoutTokens(layout);
  const pageMarginMm = Number((tokens.page.marginPx * 25.4 / 96).toFixed(2));
  const title = escapeHtml(model.documentTitle || model.header.name || "Resume");
  const contactParts = buildHeaderContactParts(model.header);
  const contactsHtml = contactParts.map(
    (part) => part.href ? `<a href="${escapeHtml(part.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(part.label)}</a>` : escapeHtml(part.label)
  ).join(escapeHtml(template.header.socialSeparator));
  const photoHtml = isSafeImageSrc(model.header.photo) ? `<img class="photo" src="${escapeHtml(model.header.photo.trim())}" alt="${escapeHtml(model.header.name)}" />` : "";
  const summaryHtml = model.header.summaryItems.length > 0 ? `<div class="paginate-block summary-block"><ul class="bullets">${model.header.summaryItems.map(
    (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
  ).join("")}</ul></div>` : "";
  const blocksHtml = [];
  for (const sec of model.sections) {
    const head = template.section.mode === "inline-rule" ? `<div class="sec-head inline"><span>${escapeHtml(sec.title)}</span><i class="rule"></i></div>` : `<div class="sec-head underline">${escapeHtml(sec.title)}</div>`;
    if (sec.variant === "entries") {
      sec.entries.forEach((entry, idx) => {
        const isFirst = idx === 0;
        const bullets = entry.bulletItems.length > 0 ? `<ul class="bullets">${entry.bulletItems.map(
          (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
        ).join("")}</ul>` : "";
        const kw = entry.keywords.length > 0 ? `<div class="kw">${escapeHtml(entry.keywords.join(template.keywords.separator))}</div>` : "";
        const padTop = isFirst ? tokens.sectionGap : tokens.entryGap;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-${entry.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<article class="entry"><div class="entry-head"><div><strong>${escapeHtml(entry.title)}</strong>${entry.subtitle ? `<span class="sub">${escapeHtml(entry.subtitle)}</span>` : ""}</div><span class="date">${escapeHtml(formatDateRange(entry.startDate, entry.endDate, model.lang))}</span></div>${bullets}${kw}</article></div>`
        );
      });
      continue;
    }
    if (sec.variant === "skills") {
      sec.skills.forEach((s, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 3;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-skill-${s.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="kv"><strong>${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(s.level)})` : ""}</strong><span>${escapeHtml(s.keywords.join(template.keywords.separator))}</span></div></div>`
        );
      });
      continue;
    }
    if (sec.variant === "certificates") {
      sec.certificates.forEach((c, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 3;
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-cert-${c.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="entry-head"><div><strong>${escapeHtml(c.name)}</strong>${c.issuer ? ` \xB7 ${escapeHtml(c.issuer)}` : ""}</div><span class="date">${escapeHtml(formatDate(c.date, model.lang))}</span></div></div>`
        );
      });
      continue;
    }
    if (sec.variant === "awards") {
      sec.awards.forEach((a, idx) => {
        const isFirst = idx === 0;
        const padTop = isFirst ? tokens.sectionGap : 5;
        const bullets = a.bulletItems.length > 0 ? `<ul class="bullets">${a.bulletItems.map(
          (b) => `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`
        ).join("")}</ul>` : "";
        blocksHtml.push(
          `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-award-${a.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<article class="entry"><div class="entry-head"><div><strong>${escapeHtml(a.name)}</strong>${a.awarder ? ` \xB7 ${escapeHtml(a.awarder)}` : ""}</div><span class="date">${escapeHtml(formatDate(a.date, model.lang))}</span></div>${bullets}</article></div>`
        );
      });
      continue;
    }
    sec.rows.forEach((r, idx) => {
      const isFirst = idx === 0;
      const padTop = isFirst ? tokens.sectionGap : 3;
      blocksHtml.push(
        `<div class="paginate-block paginate-subsection" data-section-id="${escapeHtml(sec.id)}"${isFirst ? ' data-section-start="true"' : ""} data-subsection-id="${escapeHtml(`${sec.id}-row-${r.id}`)}" style="padding-top:${padTop}px">${isFirst ? head : ""}<div class="kv"><strong>${escapeHtml(r.label)}</strong><span>${escapeHtml(r.value)}</span></div></div>`
      );
    });
  }
  return `<!doctype html>
<html lang="${escapeHtml(model.lang)}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    @page { size: A4 portrait; margin: ${pageMarginMm}mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${template.colors.body};
      font-family: ${model.fontFamily};
      font-size: ${tokens.font.body}px;
      line-height: ${tokens.lineHeight};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .paper {
      width: ${tokens.page.widthPx}px;
      min-height: ${tokens.page.heightPx}px;
      padding: ${tokens.page.marginPx}px;
      margin: 0 auto;
      background: #ffffff;
    }
    header {
      display: flex;
      flex-direction: ${template.header.layout === "stacked" ? "column" : "row"};
      justify-content: space-between;
      align-items: ${template.header.layout === "stacked" ? "flex-start" : "flex-end"};
      gap: 10px;
      padding-bottom: 6px;
      border-bottom: 1px solid ${template.colors.ruleLight};
      margin-bottom: 0;
    }
    .summary-block { padding-top: 8px; }
    .identity { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .photo { width: 56px; height: 70px; object-fit: cover; border-radius: 4px; flex-shrink: 0; }
    h1 {
      margin: 0;
      font-size: ${Math.round(tokens.font.name * template.header.nameScale)}px;
      font-weight: ${template.header.nameWeight};
      color: ${template.colors.name};
      line-height: 1.2;
    }
    .headline { font-size: ${tokens.font.headline}px; color: ${template.colors.meta}; margin-top: 2px; }
    .contacts {
      font-size: ${tokens.font.meta}px;
      color: ${template.colors.meta};
      max-width: ${template.header.contactMaxWidth}px;
      text-align: ${template.header.layout === "stacked" ? "left" : "right"};
    }
    .contacts a, .bullets a { color: inherit; text-decoration: underline; text-decoration-color: ${template.colors.ruleLight}; }
    .paginate-subsection { break-inside: avoid; page-break-inside: avoid; }
    .sec-head {
      font-size: ${tokens.font.sectionHead}px;
      font-weight: ${template.section.fontWeight};
      letter-spacing: ${template.section.letterSpacing};
      color: ${template.colors.sectionHead};
      margin-bottom: 6px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .sec-head.underline {
      border-bottom: ${template.section.ruleThickness}px solid ${template.colors.rule};
      padding-bottom: 2px;
      text-transform: ${template.section.uppercase ? "uppercase" : "none"};
    }
    .sec-head.inline { display: flex; align-items: center; gap: 8px; }
    .sec-head.inline .rule { flex: 1; height: ${template.section.ruleThickness}px; background: ${template.colors.rule}; display: block; }
    .entry { break-inside: avoid; page-break-inside: avoid; }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 2px; }
    .entry-head strong { font-size: ${tokens.font.entryTitle}px; color: ${template.colors.entry}; font-weight: ${template.entry.titleWeight}; }
    .sub { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; margin-left: 8px; }
    .date { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; white-space: nowrap; flex-shrink: 0; }
    .bullets { margin: 2px 0 0; padding: 0; list-style: none; }
    .summary-block .bullets { margin: 0; }
    .bullets li { display: flex; gap: 6px; align-items: flex-start; padding: 1px 0; margin-bottom: ${tokens.bulletMarginBottom}px; }
    .bullets .marker { color: ${template.colors.meta}; flex-shrink: 0; }
    .kw { font-size: ${tokens.font.meta - 0.5}px; color: ${template.colors.subtle}; margin-top: 2px; }
    .kv { display: flex; gap: 8px; align-items: baseline; }
    .kv strong { min-width: ${Math.min(120, template.skill.labelWidth)}px; color: ${template.colors.entry}; flex-shrink: 0; }
    p, li { orphans: 2; widows: 2; }
    @media print {
      .paper {
        width: 100%;
        max-width: none;
        min-height: 0;
        padding: 0;
        margin: 0;
      }
      .paginate-block:first-child { padding-top: 0 !important; }
    }
  </style>
</head>
<body>
  <main class="paper">
    <header class="paginate-block">
      <div class="identity">
        ${photoHtml}
        <div>
          <h1>${escapeHtml(model.header.name)}</h1>
          ${model.header.headline ? `<div class="headline">${escapeHtml(model.header.headline)}</div>` : ""}
        </div>
      </div>
      ${contactsHtml ? `<div class="contacts">${contactsHtml}</div>` : ""}
    </header>
    ${summaryHtml}
    ${blocksHtml.join("\n    ")}
  </main>
</body>
</html>`;
}

// src/core/evidence.ts
function sha256Hex(data) {
  return createHash("sha256").update(data).digest("hex");
}
function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}
function deriveEvidencePath(resumePath) {
  const name = basename(resumePath);
  if (name.endsWith(".resume.yml")) {
    return join2(dirname2(resumePath), `${name.slice(0, -".resume.yml".length)}.evidence.json`);
  }
  if (name.endsWith(".resume.yaml")) {
    return join2(dirname2(resumePath), `${name.slice(0, -".resume.yaml".length)}.evidence.json`);
  }
  return join2(dirname2(resumePath), "evidence.json");
}
async function validateResumeAndWriteEvidence(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    const paths = await ensureCareerWorkspace(workspaceRoot);
    const resumePath = input.resume_path ? resolveWithinWorkspace(workspaceRoot, input.resume_path) : resolveWithinWorkspace(workspaceRoot, join2("career", "resumes", `${input.job_key}.resume.yml`));
    if (!await exists(resumePath)) {
      return stripUndefinedDeep({
        ok: false,
        resume_path: resumePath,
        issues: [{ path: "/", message: `\u672A\u627E\u5230\u7B80\u5386\u6587\u4EF6\uFF1A${resumePath}` }]
      });
    }
    const rawBytes = await readFile(resumePath);
    const resumeSha256 = sha256Hex(rawBytes);
    const rawYaml = rawBytes.toString("utf8");
    const parsed = parseResumeYaml(rawYaml);
    if (!parsed.ok) {
      return stripUndefinedDeep({ ok: false, resume_path: resumePath, issues: parsed.issues });
    }
    const visibleBullets = enumerateVisibleBullets(parsed.document);
    const claimsOut = [];
    const needsReview = [];
    const experienceCache = /* @__PURE__ */ new Map();
    const readExperience = async (id) => {
      if (experienceCache.has(id)) return experienceCache.get(id) ?? null;
      let expPath;
      try {
        expPath = resolveWithinWorkspace(careerPaths(workspaceRoot).experiencesDir, `${id}.md`);
      } catch {
        experienceCache.set(id, null);
        return null;
      }
      if (!await exists(expPath)) {
        experienceCache.set(id, null);
        return null;
      }
      const content = await readFile(expPath, "utf8");
      experienceCache.set(id, content);
      return content;
    };
    for (const claim of input.claims ?? []) {
      const targetText = claim.text;
      let matches = visibleBullets.filter((b) => b.text === targetText);
      if (matches.length > 1 && claim.itemName) {
        matches = matches.filter((b) => b.itemName === claim.itemName);
      }
      if (matches.length > 1 && claim.sectionId) {
        matches = matches.filter((b) => b.sectionId === claim.sectionId);
      }
      let pointer;
      let issue;
      let verified = true;
      if (matches.length === 0) {
        verified = false;
        issue = "\u6B63\u6587\u4E2D\u672A\u7CBE\u786E\u5339\u914D\u5230\u8BE5\u8981\u70B9\uFF08\u53EF\u80FD\u5DF2\u9690\u85CF\u6216\u5DF2\u6539\u5199\uFF09\u3002";
        needsReview.push({
          text: targetText,
          reason: "not_found",
          detail: issue
        });
      } else if (matches.length > 1) {
        verified = false;
        const candidates = matches.map((m) => m.pointer);
        issue = `\u6B63\u6587\u4E2D\u5B58\u5728 ${matches.length} \u5904\u76F8\u540C\u6587\u672C\uFF0C\u672A\u731C\u6D4B\u4F4D\u7F6E\uFF0C\u8BF7\u8865\u5145 itemName \u6216 sectionId\u3002`;
        needsReview.push({
          text: targetText,
          reason: "ambiguous",
          candidates,
          detail: issue
        });
      } else {
        pointer = matches[0].pointer;
      }
      const sources = Array.isArray(claim.sources) ? claim.sources : [];
      if (sources.length === 0) {
        verified = false;
        const detail = "\u672A\u63D0\u4F9B\u7ECF\u5386\u6765\u6E90\uFF0C\u5F52\u4E3A\u5F85\u6838\u5BF9\u3002";
        issue = issue ?? detail;
        needsReview.push({
          text: targetText,
          reason: "missing_source",
          detail
        });
      } else {
        for (const src of sources) {
          const trimmedQuote = (src.quote ?? "").trim();
          if (!trimmedQuote) {
            verified = false;
            const detail = `\u6765\u6E90 experiences/${src.id}.md \u7684\u6458\u5F55\u4E3A\u7A7A\uFF0C\u65E0\u6CD5\u6838\u9A8C\u51FA\u5904\u3002`;
            issue = issue ?? detail;
            needsReview.push({
              text: targetText,
              reason: "empty_quote",
              detail
            });
            continue;
          }
          const expText = await readExperience(src.id);
          if (expText === null) {
            verified = false;
            const detail = `\u672A\u627E\u5230\u7ECF\u5386\u6E90\u6587\u4EF6 experiences/${src.id}.md\u3002`;
            issue = issue ?? detail;
            needsReview.push({
              text: targetText,
              reason: "missing_source_file",
              detail
            });
          } else if (!normalizeWhitespace(expText).includes(normalizeWhitespace(trimmedQuote))) {
            verified = false;
            const detail = `\u5728 experiences/${src.id}.md \u4E2D\u672A\u627E\u5230\u6458\u5F55\uFF1A\u201C${src.quote}\u201D\u3002`;
            issue = issue ?? detail;
            needsReview.push({
              text: targetText,
              reason: "quote_not_found",
              detail
            });
          }
        }
      }
      const resolvedClaim = {
        text: targetText,
        ...pointer !== void 0 ? { pointer } : {},
        ...claim.itemName !== void 0 ? { itemName: claim.itemName } : {},
        ...claim.sectionId !== void 0 ? { sectionId: claim.sectionId } : {},
        sources,
        verified,
        ...issue !== void 0 ? { issue } : {}
      };
      claimsOut.push(resolvedClaim);
    }
    const covered = new Set(claimsOut.map((claim) => claim.pointer));
    for (const bullet of visibleBullets) {
      if (covered.has(bullet.pointer)) continue;
      needsReview.push({
        text: bullet.text,
        reason: "missing_claim",
        candidates: [bullet.pointer],
        detail: "\u6B64\u8981\u70B9\u7F3A\u5C11\u552F\u4E00\u5BF9\u5E94\u7684\u9648\u8FF0\uFF0C\u8BF7\u8865\u5145\u539F\u53E5\u4E0E\u7ECF\u5386\u6458\u5F55\u3002"
      });
    }
    const evidence = stripUndefinedDeep({
      version: 1,
      resume_sha256: resumeSha256,
      generated_at: (/* @__PURE__ */ new Date()).toISOString(),
      claims: claimsOut,
      excluded: input.excluded ?? [],
      needs_review: needsReview
    });
    const evidencePath = deriveEvidencePath(resumePath);
    await atomicWriteFile(evidencePath, `${JSON.stringify(evidence, null, 2)}
`);
    return stripUndefinedDeep({
      ok: true,
      resume_path: resumePath,
      evidence_path: evidencePath,
      evidence
    });
  });
}

// src/core/application-types.ts
function parseOutcomeSummary(appId, outcomeText, flags) {
  const field = (name) => {
    const m = outcomeText.match(new RegExp(`^- ${name}:\\s*(.+)$`, "m"));
    return m ? m[1].trim() : "";
  };
  const logLines = outcomeText.split(/\r?\n/).filter((line) => /^- \[[^\]]+\]\s+/.test(line.trim()));
  const latestNote = logLines.length > 0 ? logLines[logLines.length - 1].replace(/^- /, "").trim() : "";
  return {
    application_id: appId,
    applied_at: field("applied_at"),
    recorded_at: field("recorded_at"),
    material_source: field("material_source") || "\u65E0\u7B80\u5386\u5FEB\u7167",
    has_resume: flags.has_resume,
    has_evidence: flags.has_evidence,
    has_pdf: flags.has_pdf,
    resume_rel_path: `career/applications/${appId}/resume.yml`,
    outcome_rel_path: `career/applications/${appId}/outcome.md`,
    latest_note: latestNote
  };
}

// src/core/applications.ts
function mintApplicationId(jobKey) {
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
  const suffix = randomBytes2(2).toString("hex");
  const prefix = jobKey.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "job";
  return `app-${prefix}-${stamp}-${suffix}`;
}
async function readJobsLocal(workspaceRoot) {
  const { jobsCsvPath } = careerPaths(workspaceRoot);
  if (!await exists(jobsCsvPath)) return [];
  const raw = await readFile2(jobsCsvPath, "utf8");
  return parseCsvObjects(raw).map(jobFromCsvRow).filter((j) => j.job_key.length > 0);
}
async function writeJobsLocal(workspaceRoot, jobs) {
  const { jobsCsvPath } = careerPaths(workspaceRoot);
  const csv = serializeCsvObjects(JOBS_CSV_HEADERS, jobs.map(jobToCsvRow));
  await atomicWriteFile(jobsCsvPath, csv);
}
async function ensureJobStageAtLeastApplied(workspaceRoot, jobKey) {
  const jobs = await readJobsLocal(workspaceRoot);
  const idx = jobs.findIndex((j) => j.job_key === jobKey);
  if (idx < 0) return "applied";
  const current = jobs[idx];
  if (STAGE_RANK[current.stage] < STAGE_RANK.applied) {
    jobs[idx] = { ...current, stage: "applied" };
    await writeJobsLocal(workspaceRoot, jobs);
    return "applied";
  }
  return current.stage;
}
async function findExistingApplicationId(workspaceRoot, jobKey) {
  const { applicationsDir } = careerPaths(workspaceRoot);
  if (!await exists(applicationsDir)) return void 0;
  const entries = await readdir(applicationsDir, { withFileTypes: true });
  const matches = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".tmp-")) continue;
    const outcomePath = join3(applicationsDir, entry.name, "outcome.md");
    if (!await exists(outcomePath)) continue;
    const text = await readFile2(outcomePath, "utf8");
    if (text.includes(`- job_key: ${jobKey}`)) {
      matches.push(entry.name);
    }
  }
  matches.sort();
  return matches[matches.length - 1];
}
async function listJobApplications(workspaceRoot, jobKey) {
  const { applicationsDir } = careerPaths(workspaceRoot);
  if (!await exists(applicationsDir)) return [];
  const entries = await readdir(applicationsDir, { withFileTypes: true });
  const items = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".tmp-")) continue;
    const appDir = join3(applicationsDir, entry.name);
    const outcomePath = join3(appDir, "outcome.md");
    if (!await exists(outcomePath)) continue;
    const text = await readFile2(outcomePath, "utf8");
    if (!text.includes(`- job_key: ${jobKey}`)) continue;
    const [has_resume, has_evidence, has_pdf] = await Promise.all([
      exists(join3(appDir, "resume.yml")),
      exists(join3(appDir, "evidence.json")),
      exists(join3(appDir, "resume.pdf"))
    ]);
    items.push(parseOutcomeSummary(entry.name, text, { has_resume, has_evidence, has_pdf }));
  }
  items.sort((a, b) => b.application_id.localeCompare(a.application_id));
  return stripUndefinedDeep(items);
}
function updateOutcomeHeader(outcomeText, updates) {
  let next = outcomeText;
  if (updates.pdfAttached !== void 0) {
    if (/^- pdf_attached:/m.test(next)) {
      next = next.replace(/^- pdf_attached:.*$/m, `- pdf_attached: ${updates.pdfAttached ? "true" : "false"}`);
    }
  }
  if (updates.materialLabel !== void 0) {
    if (/^- material_source:/m.test(next)) {
      next = next.replace(/^- material_source:.*$/m, `- material_source: ${updates.materialLabel}`);
    }
  }
  if (updates.appliedAt && updates.appliedAt.trim()) {
    if (/^- applied_at:\s*未指定/m.test(next)) {
      next = next.replace(/^- applied_at:.*$/m, `- applied_at: ${updates.appliedAt.trim()}`);
    }
  }
  return next;
}
async function applySupplementsToExisting(workspaceRoot, appDir, input) {
  const outcomePath = join3(appDir, "outcome.md");
  let outcomeText = await exists(outcomePath) ? await readFile2(outcomePath, "utf8") : "";
  let pdfUpdated = false;
  let noteAppended = false;
  if (input.pdf_path) {
    const pdfAbs = resolveWithinWorkspace(workspaceRoot, input.pdf_path);
    if (await exists(pdfAbs)) {
      const pdfBytes = await readFile2(pdfAbs);
      await atomicWriteFile(join3(appDir, "resume.pdf"), pdfBytes);
      pdfUpdated = true;
      outcomeText = updateOutcomeHeader(outcomeText, {
        pdfAttached: true,
        materialLabel: "\u5B9E\u9645\u63D0\u4EA4\u4EF6",
        appliedAt: input.applied_at
      });
    }
  } else if (input.applied_at?.trim()) {
    outcomeText = updateOutcomeHeader(outcomeText, { appliedAt: input.applied_at });
  }
  const trimmedNote = input.note?.trim();
  if (trimmedNote) {
    const alreadyPresent = outcomeText.split(/\r?\n/).some((line) => line.endsWith(`] ${trimmedNote}`) || line.trim() === trimmedNote);
    if (!alreadyPresent) {
      outcomeText = `${outcomeText.trimEnd()}
- [${(/* @__PURE__ */ new Date()).toISOString()}] ${trimmedNote}
`;
      noteAppended = true;
    }
  }
  if (pdfUpdated || noteAppended || input.applied_at?.trim()) {
    await atomicWriteFile(outcomePath, outcomeText);
  }
  const pdfFrozen = await exists(join3(appDir, "resume.pdf"));
  const evidenceFrozen = await exists(join3(appDir, "evidence.json"));
  const materialSource = pdfFrozen || outcomeText.includes("\u5B9E\u9645\u63D0\u4EA4\u4EF6") ? "actual_submission" : outcomeText.includes("\u5F53\u65F6\u8349\u7A3F") ? "workspace_draft" : "no_resume";
  return { materialSource, evidenceFrozen, pdfFrozen, pdfUpdated, noteAppended };
}
async function recordApplicationUnlocked(workspaceRoot, input, hooks) {
  const paths = await ensureCareerWorkspace(workspaceRoot);
  let existingId;
  if (input.reapply) {
    if (input.application_id) {
      const candidateDir = resolveWithinWorkspace(paths.applicationsDir, input.application_id);
      if (await exists(candidateDir)) {
        existingId = input.application_id;
      }
    }
  } else {
    existingId = input.application_id ? await exists(resolveWithinWorkspace(paths.applicationsDir, input.application_id)) ? input.application_id : void 0 : await findExistingApplicationId(workspaceRoot, input.job_key);
  }
  if (existingId) {
    const appDir = resolveWithinWorkspace(paths.applicationsDir, existingId);
    const supplement = await applySupplementsToExisting(workspaceRoot, appDir, input);
    if (hooks?.beforeIndexUpdate) {
      await hooks.beforeIndexUpdate(existingId);
    }
    const jobStage2 = await ensureJobStageAtLeastApplied(workspaceRoot, input.job_key);
    return stripUndefinedDeep({
      status: "reused",
      application_id: existingId,
      application_dir: appDir,
      job_stage: jobStage2,
      material_source: supplement.materialSource,
      evidence_frozen: supplement.evidenceFrozen,
      pdf_frozen: supplement.pdfFrozen,
      pdf_updated: supplement.pdfUpdated,
      note_appended: supplement.noteAppended
    });
  }
  const appId = input.application_id?.trim() || mintApplicationId(input.job_key);
  const targetDir = resolveWithinWorkspace(paths.applicationsDir, appId);
  const tempDir = join3(paths.applicationsDir, `.tmp-${appId}-${randomBytes2(3).toString("hex")}`);
  await mkdir2(tempDir, { recursive: true });
  let evidenceFrozen = false;
  let pdfFrozen = false;
  let materialSource = "no_resume";
  try {
    const dossierPath2 = resolveWithinWorkspace(paths.dossiersDir, `${input.job_key}.md`);
    if (await exists(dossierPath2)) {
      await copyFile(dossierPath2, join3(tempDir, "jd.md"));
    }
    const resumePath = input.resume_path ? resolveWithinWorkspace(workspaceRoot, input.resume_path) : resolveWithinWorkspace(paths.resumesDir, `${input.job_key}.resume.yml`);
    if (await exists(resumePath)) {
      const resumeBytes = await readFile2(resumePath);
      const resumeSha = sha256Hex(resumeBytes);
      await writeFile2(join3(tempDir, "resume.yml"), resumeBytes);
      materialSource = input.is_submitted_artifact ? "actual_submission" : "workspace_draft";
      const evPath = deriveEvidencePath(resumePath);
      if (await exists(evPath)) {
        try {
          const evRaw = await readFile2(evPath, "utf8");
          const evParsed = JSON.parse(evRaw);
          if (evParsed.resume_sha256 === resumeSha) {
            await writeFile2(join3(tempDir, "evidence.json"), evRaw, "utf8");
            evidenceFrozen = true;
          }
        } catch {
        }
      }
    }
    if (input.pdf_path) {
      const pdfAbs = resolveWithinWorkspace(workspaceRoot, input.pdf_path);
      if (await exists(pdfAbs)) {
        await copyFile(pdfAbs, join3(tempDir, "resume.pdf"));
        pdfFrozen = true;
        materialSource = "actual_submission";
      }
    }
    const materialLabel = materialSource === "actual_submission" ? "\u5B9E\u9645\u63D0\u4EA4\u4EF6" : materialSource === "workspace_draft" ? "\u5F53\u65F6\u8349\u7A3F\uFF08\u5DE5\u4F5C\u533A\u7248\u672C\uFF0C\u975E\u7528\u6237\u786E\u8BA4\u7684\u5B9E\u9645\u63D0\u4EA4\u9644\u4EF6\uFF09" : "\u65E0\u7B80\u5386\u5FEB\u7167\uFF08\u6309 JD \u8BB0\u5F55\u5DF2\u6295\uFF09";
    const outcomeLines = [
      `# \u6295\u9012\u8BB0\u5F55 \xB7 ${appId}`,
      "",
      `- job_key: ${input.job_key}`,
      `- application_id: ${appId}`,
      `- recorded_at: ${(/* @__PURE__ */ new Date()).toISOString()}`,
      `- applied_at: ${input.applied_at?.trim() || "\u672A\u6307\u5B9A\uFF08\u6309\u8BB0\u5F55\u65E5\u8BA1\uFF09"}`,
      `- material_source: ${materialLabel}`,
      `- pdf_attached: ${pdfFrozen ? "true" : "false"}`,
      `- evidence_frozen: ${evidenceFrozen ? "true" : "false"}`,
      "",
      "## \u8DDF\u8FDB\u4E0E\u53CD\u9988\u65E5\u5FD7",
      ...input.note?.trim() ? [`- [${(/* @__PURE__ */ new Date()).toISOString()}] ${input.note.trim()}`] : [],
      ""
    ];
    await writeFile2(join3(tempDir, "outcome.md"), outcomeLines.join("\n"), "utf8");
    await atomicMoveDir(tempDir, targetDir);
  } catch (error) {
    await rm2(tempDir, { recursive: true, force: true }).catch(() => void 0);
    throw error;
  }
  if (hooks?.beforeIndexUpdate) {
    await hooks.beforeIndexUpdate(appId);
  }
  const jobStage = await ensureJobStageAtLeastApplied(workspaceRoot, input.job_key);
  return stripUndefinedDeep({
    status: "created",
    application_id: appId,
    application_dir: targetDir,
    job_stage: jobStage,
    material_source: materialSource,
    evidence_frozen: evidenceFrozen,
    pdf_frozen: pdfFrozen
  });
}
async function recordApplication(workspaceRoot, input, hooks) {
  return withWorkspaceLock(
    workspaceRoot,
    () => recordApplicationUnlocked(workspaceRoot, input, hooks)
  );
}

// src/core/jobs.ts
var TRACKING_QUERY_PARAMS = /* @__PURE__ */ new Set([
  "spread",
  "hidemokabrand",
  "custombrand",
  "from",
  "ref",
  "source",
  "spm"
]);
function normalizeJobUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    const kept = new URLSearchParams();
    const keys = [...parsed.searchParams.keys()].sort();
    for (const key of keys) {
      const lower = key.toLowerCase();
      if (lower.startsWith("utm_") || TRACKING_QUERY_PARAMS.has(lower)) continue;
      for (const value of parsed.searchParams.getAll(key)) {
        kept.append(key, value);
      }
    }
    parsed.search = kept.toString();
    if (parsed.hash.includes("?")) {
      const qIdx = parsed.hash.indexOf("?");
      const hashPath = parsed.hash.slice(0, qIdx);
      const hashParams = new URLSearchParams(parsed.hash.slice(qIdx + 1));
      const keptHash = new URLSearchParams();
      const hashKeys = [...hashParams.keys()].sort();
      for (const key of hashKeys) {
        const lower = key.toLowerCase();
        if (lower.startsWith("utm_") || TRACKING_QUERY_PARAMS.has(lower)) continue;
        for (const value of hashParams.getAll(key)) {
          keptHash.append(key, value);
        }
      }
      const nextHashQuery = keptHash.toString();
      parsed.hash = nextHashQuery ? `${hashPath}?${nextHashQuery}` : hashPath;
    }
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.slice(0, -1);
    }
    parsed.hostname = parsed.hostname.toLowerCase();
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
async function readJobs(workspaceRoot) {
  const { jobsCsvPath } = careerPaths(workspaceRoot);
  if (!await exists(jobsCsvPath)) return [];
  const raw = await readFile3(jobsCsvPath, "utf8");
  return parseCsvObjects(raw).map(jobFromCsvRow).filter((j) => j.job_key.length > 0);
}
async function writeJobsUnlocked(workspaceRoot, jobs) {
  const { jobsCsvPath } = careerPaths(workspaceRoot);
  const csv = serializeCsvObjects(
    JOBS_CSV_HEADERS,
    jobs.map(jobToCsvRow)
  );
  await atomicWriteFile(jobsCsvPath, csv);
}
function generateJobKey(company, batch, role, identity) {
  const base = [
    sanitizeSlug(company, "co"),
    sanitizeSlug(batch || "general", "batch"),
    sanitizeSlug(role, "role")
  ].join("-");
  const hash = createHash2("sha256").update(`${company}\0${batch}\0${role}\0${identity ?? ""}`).digest("hex").slice(0, 6);
  return `${base.slice(0, 48)}-${hash}`;
}
function dossierPath(workspaceRoot, jobKey) {
  return resolveWithinWorkspace(careerPaths(workspaceRoot).dossiersDir, `${jobKey}.md`);
}
function extractDossierExternalId(markdown) {
  const match = markdown.match(/^- 职位ID:\s*(.+)$/m);
  return match ? match[1].trim() : "";
}
function normalizeForDedup(text) {
  return text.replace(/\s+/g, " ").trim();
}
function ensureMetaLine(markdown, label, value) {
  const trimmed = value?.trim();
  if (!trimmed) return markdown;
  const prefix = `- ${label}:`;
  if (markdown.includes(prefix)) return markdown;
  return markdown.replace(/(^## 基本信息\n)/m, `$1${prefix} ${trimmed}
`);
}
function buildDossierMarkdown(job, extra, existingContent) {
  const now = localTodayIso();
  if (existingContent) {
    let next = existingContent;
    next = ensureMetaLine(next, "\u804C\u4F4DID", extra.external_job_id);
    next = ensureMetaLine(next, "\u90E8\u95E8/\u56E2\u961F", extra.department);
    next = ensureMetaLine(next, "\u6295\u9012\u6E20\u9053", extra.channel);
    next = ensureMetaLine(next, "\u6E20\u9053\u51FA\u5904", extra.channel_source);
    next = ensureMetaLine(next, "\u90AE\u7BB1/\u5185\u63A8\u5165\u53E3", extra.referral_entry);
    next = ensureMetaLine(next, "\u6295\u9012\u65E5\u671F", extra.applied_at);
    next = ensureMetaLine(next, "\u5386\u53F2\u7B80\u5386", extra.historical_resume_note);
    const normExisting = normalizeForDedup(next);
    const updates = [];
    if (extra.jd_text?.trim() && !normExisting.includes(normalizeForDedup(extra.jd_text))) {
      updates.push(`
### \u66F4\u65B0\u7684 JD \u539F\u6587\uFF08${extra.source_date ?? now}\uFF09

${extra.jd_text.trim()}
`);
    }
    if (extra.verification_failed) {
      const noteText = extra.failure_note || "\u9875\u9762\u4E0D\u53EF\u8FBE\u6216\u9700\u767B\u5F55\u9A8C\u8BC1";
      const line = `- [${now}] \u590D\u67E5\u672A\u6838\u5B9E\uFF08\u4FDD\u7559\u65E7\u539F\u6587\u4E0E\u4E0A\u6B21\u6838\u9A8C\u65E5 ${job.verified_at || "\u672A\u77E5"}\uFF09\uFF1A${noteText}`;
      if (!next.includes(line)) {
        updates.push(`
${line}
`);
      }
    }
    if (extra.rules?.trim() && !normExisting.includes(normalizeForDedup(extra.rules))) {
      updates.push(`
### \u6821\u62DB\u89C4\u5219\u8865\u5145\uFF08${now}\uFF09

${extra.rules.trim()}
`);
    }
    if (extra.deduction?.trim() && !normExisting.includes(normalizeForDedup(extra.deduction))) {
      updates.push(`
### \u5DE5\u4F5C\u63A8\u6F14\u4E0E\u7F3A\u53E3\uFF08${now}\uFF09

${extra.deduction.trim()}
`);
    }
    if (extra.comparison?.trim() && !normExisting.includes(normalizeForDedup(extra.comparison))) {
      updates.push(`
### \u5BF9\u7167\u53CD\u9988\uFF08${now}\uFF09

${extra.comparison.trim()}
`);
    }
    if (extra.receipt_note?.trim() && !normExisting.includes(normalizeForDedup(extra.receipt_note))) {
      updates.push(`
- [${now}] \u56DE\u6267/\u53CD\u9988\uFF1A${extra.receipt_note.trim()}
`);
    }
    return updates.length > 0 ? `${next.trimEnd()}
${updates.join("")}` : next;
  }
  const lines = [
    `# ${job.company} \xB7 ${job.role}`,
    "",
    "## \u57FA\u672C\u4FE1\u606F",
    `- job_key: ${job.job_key}`,
    `- \u6279\u6B21: ${job.batch || "\u672A\u6807\u6CE8"}`,
    ...extra.department?.trim() ? [`- \u90E8\u95E8/\u56E2\u961F: ${extra.department.trim()}`] : [],
    `- \u5730\u70B9: ${job.location || "\u672A\u6807\u6CE8"}`,
    ...extra.external_job_id?.trim() ? [`- \u804C\u4F4DID: ${extra.external_job_id.trim()}`] : [],
    ...extra.channel?.trim() ? [`- \u6295\u9012\u6E20\u9053: ${extra.channel.trim()}`] : [],
    ...extra.channel_source?.trim() ? [`- \u6E20\u9053\u51FA\u5904: ${extra.channel_source.trim()}`] : [],
    ...extra.referral_entry?.trim() ? [`- \u90AE\u7BB1/\u5185\u63A8\u5165\u53E3: ${extra.referral_entry.trim()}`] : [],
    ...extra.applied_at?.trim() ? [`- \u6295\u9012\u65E5\u671F: ${extra.applied_at.trim()}`] : [],
    `- \u6765\u6E90\u94FE\u63A5: ${job.source_url || "\u65E0"}`,
    `- \u4E0A\u6B21\u6838\u9A8C\u65E5: ${job.verified_at || "\u672A\u6838\u5B9E"}`,
    ...extra.historical_resume_note?.trim() ? [`- \u5386\u53F2\u7B80\u5386: ${extra.historical_resume_note.trim()}`] : [],
    "",
    "## JD \u539F\u6587",
    extra.jd_text?.trim() ? `> \u6765\u6E90\u65E5\u671F\uFF1A${extra.source_date ?? (job.verified_at || now)}

${extra.jd_text.trim()}` : "\u5F85\u8865\u5145\u516C\u5F00\u62DB\u8058\u539F\u6587\u3002",
    "",
    "## \u5F53\u6279\u89C4\u5219\u4E0E\u95E8\u69DB",
    extra.rules?.trim() || "\u5F85\u6838\u5BF9\u5F53\u671F\u5B98\u65B9\u6821\u62DB\u89C4\u5219\uFF08\u5C4A\u522B\u3001\u5230\u5C97\u3001\u8F6C\u6B63\u3001\u5FD7\u613F\u4E92\u65A5\u3001\u5185\u63A8\u987A\u5E8F\uFF09\u3002",
    "",
    "## \u5DE5\u4F5C\u63A8\u6F14\u4E0E\u7F3A\u53E3",
    extra.deduction?.trim() || "\u5F85\u8865\u5145\u65E5\u5E38\u91CD\u590D\u5DE5\u4F5C\u3001\u4EA4\u4ED8\u7269\u4E0E\u4E2A\u4EBA\u8BC1\u636E\u7F3A\u53E3\u3002",
    "",
    "## \u5BF9\u7167\u4E0E\u53CD\u9988",
    extra.comparison?.trim() || "\u6682\u65E0\u5BF9\u7167\u8BB0\u5F55\u3002",
    "",
    "## \u6838\u9A8C\u4E0E\u8DDF\u8FDB\u65E5\u5FD7",
    ...extra.verification_failed ? [`- [${now}] \u590D\u67E5\u5931\u8D25\uFF1A${extra.failure_note || "\u65E0\u6CD5\u8BBF\u95EE\u6216\u9700\u8981\u767B\u5F55"}\uFF08\u672A\u6807\u8BB0\u5173\u95ED\uFF09`] : job.verified_at ? [`- [${job.verified_at}] \u9996\u6B21\u6838\u9A8C\u5165\u5E93`] : [`- [${now}] \u5EFA\u6863\uFF08\u5F85\u6838\u5B9E\uFF09`],
    ...extra.receipt_note?.trim() ? [`- [${now}] \u5386\u53F2\u56DE\u6267/\u53CD\u9988\uFF1A${extra.receipt_note.trim()}`] : [],
    ""
  ];
  return lines.join("\n");
}
async function readAllDossierIds(workspaceRoot, jobs) {
  const map = /* @__PURE__ */ new Map();
  for (const j of jobs) {
    const dp = dossierPath(workspaceRoot, j.job_key);
    if (await exists(dp)) {
      const content = await readFile3(dp, "utf8");
      const extId = extractDossierExternalId(content);
      if (extId) map.set(j.job_key, extId);
    }
  }
  return map;
}
async function upsertJob(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot);
    const jobs = await readJobs(workspaceRoot);
    const batch = (input.batch ?? "").trim();
    const company = input.company.trim();
    const role = input.role.trim();
    const normUrl = normalizeJobUrl(input.source_url ?? "");
    const extId = (input.external_job_id ?? "").trim();
    let existingIdx = -1;
    if (input.job_key) {
      existingIdx = jobs.findIndex((j) => j.job_key === input.job_key);
    }
    if (existingIdx < 0 && extId) {
      const dossierIds = await readAllDossierIds(workspaceRoot, jobs);
      existingIdx = jobs.findIndex(
        (j) => j.company === company && j.batch === batch && dossierIds.get(j.job_key) === extId
      );
    }
    if (existingIdx < 0 && normUrl) {
      existingIdx = jobs.findIndex(
        (j) => j.batch === batch && j.source_url.length > 0 && normalizeJobUrl(j.source_url) === normUrl
      );
    }
    if (existingIdx < 0 && !input.allow_duplicate) {
      const sameName = jobs.filter(
        (j) => j.company === company && j.batch === batch && j.role === role
      );
      if (sameName.length > 0) {
        return stripUndefinedDeep({
          status: "possible_duplicate",
          message: `\u53D1\u73B0\u540C\u6279\u6B21\u540C\u540D\u5C97\u4F4D\u300C${company} \xB7 ${role}\u300D\uFF08\u5171 ${sameName.length} \u6761\uFF09\uFF0C\u7F3A\u4E4F\u53EF\u9760\u804C\u4F4D ID \u6216\u94FE\u63A5\u5339\u914D\uFF0C\u672A\u81EA\u52A8\u5408\u5E76\u3002\u8BF7\u786E\u8BA4\u662F\u5426\u4E3A\u540C\u4E00\u5C97\u4F4D\u6216\u4F20\u5165 job_key / external_job_id / source_url\u3002`,
          candidates: sameName
        });
      }
    }
    let status;
    let savedJob;
    let dp;
    if (existingIdx >= 0) {
      const prev = jobs[existingIdx];
      savedJob = {
        ...prev,
        company: company || prev.company,
        batch: batch || prev.batch,
        role: role || prev.role,
        location: input.location?.trim() || prev.location,
        source_url: input.source_url?.trim() || prev.source_url,
        verified_at: input.verification_failed ? prev.verified_at : input.verified_at?.trim() || prev.verified_at,
        availability: input.verification_failed ? prev.availability : input.availability ?? prev.availability,
        assessment: input.preserve_manual ? prev.assessment || input.assessment?.trim() || "" : input.assessment?.trim() ?? prev.assessment,
        stage: input.preserve_manual ? prev.stage : input.stage ?? prev.stage,
        followed: input.preserve_manual ? prev.followed : input.followed ?? prev.followed,
        deadline: input.preserve_manual ? prev.deadline || input.deadline?.trim() || "" : input.deadline?.trim() ?? prev.deadline,
        follow_up_on: input.preserve_manual ? prev.follow_up_on || input.follow_up_on?.trim() || "" : input.follow_up_on?.trim() ?? prev.follow_up_on,
        next_action: input.preserve_manual ? prev.next_action || input.next_action?.trim() || "" : input.next_action?.trim() ?? prev.next_action
      };
      jobs[existingIdx] = savedJob;
      dp = dossierPath(workspaceRoot, savedJob.job_key);
      const prevDossier = await exists(dp) ? await readFile3(dp, "utf8") : void 0;
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input, prevDossier));
      await writeJobsUnlocked(workspaceRoot, jobs);
      status = "updated";
    } else {
      const jobKey = input.job_key?.trim() || generateJobKey(company, batch, role, extId || normUrl || `${jobs.length}`);
      savedJob = {
        job_key: jobKey,
        company,
        batch,
        role,
        location: input.location?.trim() ?? "",
        source_url: input.source_url?.trim() ?? "",
        verified_at: input.verification_failed ? "" : input.verified_at?.trim() ?? "",
        availability: input.verification_failed ? "unknown" : input.availability ?? "unknown",
        assessment: input.assessment?.trim() ?? "",
        stage: input.stage ?? "exploring",
        followed: input.followed ?? false,
        deadline: input.deadline?.trim() ?? "",
        follow_up_on: input.follow_up_on?.trim() ?? "",
        next_action: input.next_action?.trim() ?? ""
      };
      jobs.push(savedJob);
      dp = dossierPath(workspaceRoot, jobKey);
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input));
      await writeJobsUnlocked(workspaceRoot, jobs);
      status = "created";
    }
    let applicationId;
    if (input.stage === "applied" && !input.preserve_manual) {
      const appRes = await recordApplicationUnlocked(workspaceRoot, {
        job_key: savedJob.job_key,
        applied_at: input.applied_at,
        note: input.receipt_note
      });
      applicationId = appRes.application_id;
    }
    return stripUndefinedDeep({
      status,
      job: savedJob,
      dossier_path: dp,
      ...applicationId ? { application_id: applicationId } : {}
    });
  });
}
async function updateJobStatus(workspaceRoot, input) {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot);
    const jobs = await readJobs(workspaceRoot);
    const idx = jobs.findIndex((j) => j.job_key === input.job_key);
    if (idx < 0) {
      return { status: "not_found", message: `\u672A\u627E\u5230\u5C97\u4F4D job_key="${input.job_key}"\u3002` };
    }
    const current = jobs[idx];
    if (input.expected) {
      const conflicts = [];
      for (const [key, expectedVal] of Object.entries(input.expected)) {
        const field = key;
        const actualVal = current[field];
        if (String(actualVal) !== String(expectedVal)) {
          conflicts.push({
            field,
            expected: String(expectedVal),
            actual: String(actualVal)
          });
        }
      }
      if (conflicts.length > 0) {
        return { status: "conflict", job: current, conflicts };
      }
    }
    const next = {
      ...current,
      followed: input.toggle_follow ? !current.followed : input.followed ?? current.followed,
      stage: input.stage ?? current.stage,
      availability: input.availability ?? current.availability,
      assessment: input.assessment !== void 0 ? input.assessment : current.assessment,
      deadline: input.deadline !== void 0 ? input.deadline : current.deadline,
      follow_up_on: input.follow_up_on !== void 0 ? input.follow_up_on : current.follow_up_on,
      next_action: input.next_action !== void 0 ? input.next_action : current.next_action
    };
    jobs[idx] = next;
    await writeJobsUnlocked(workspaceRoot, jobs);
    return { status: "updated", job: next };
  });
}
function mapLegacyStage(raw) {
  const s = raw.trim();
  if (!s) return "exploring";
  if (s.includes("offer") || s.includes("\u5F55\u7528") || s.includes("Offer")) return "offer";
  if (s.includes("\u62D2") || s.includes("\u6302") || s.includes("\u672A\u901A\u8FC7") || s.includes("\u6DD8\u6C70")) return "rejected";
  if (s.includes("\u64A4\u56DE") || s.includes("\u653E\u5F03")) return "withdrawn";
  if (s.includes("\u9762")) return "interview";
  if (s.includes("\u5DF2\u6295") || s.includes("\u7B14\u8BD5") || s.includes("\u6D4B\u8BC4") || s.includes("\u6295\u9012\u4E2D")) return "applied";
  if (s.includes("\u51C6\u5907")) return "preparing";
  return "exploring";
}
function mapLegacyAvailability(raw) {
  const s = raw.trim();
  if (s.includes("\u5173\u95ED") || s.includes("\u622A\u6B62") || s.includes("\u7ED3\u675F")) return "closed";
  if (s.includes("\u6295\u9012\u5165\u53E3") || s.includes("\u5F00\u653E") || s.includes("\u70ED\u62DB") || s.includes("\u62DB\u8058\u4E2D")) return "open";
  return "unknown";
}
function formatBatchRuleLine(row) {
  const parts = [];
  const label = [row["\u5C4A\u522B"], row["\u62DB\u8058\u7C7B\u578B"]].filter(Boolean).join("");
  if (row["\u5F00\u653E\u72B6\u6001"]) parts.push(`\u5F00\u653E\u72B6\u6001=${row["\u5F00\u653E\u72B6\u6001"]}`);
  if (row["\u5F00\u59CB\u65E5"]) parts.push(`\u5F00\u59CB=${row["\u5F00\u59CB\u65E5"]}`);
  if (row["\u622A\u6B62\u65E5"]) parts.push(`\u622A\u6B62=${row["\u622A\u6B62\u65E5"]}`);
  if (row["\u5FD7\u613F\u53CA\u8DE8\u6279\u6B21\u89C4\u5219"]) parts.push(`\u89C4\u5219=${row["\u5FD7\u613F\u53CA\u8DE8\u6279\u6B21\u89C4\u5219"]}`);
  if (row["\u5F80\u5E74\u53C2\u8003"]) parts.push(`\u5F80\u5E74\u53C2\u8003=${row["\u5F80\u5E74\u53C2\u8003"]}`);
  if (row["\u5B98\u65B9\u6765\u6E90"]) parts.push(`\u6765\u6E90=${row["\u5B98\u65B9\u6765\u6E90"]}`);
  if (parts.length === 0) return "";
  return `- \u6279\u6B21\u300C${label || "\u901A\u7528"}\u300D\uFF1A${parts.join("\uFF1B")}`;
}
async function importLegacyJobsCsv(workspaceRoot, csvPath) {
  const absCsvPath = resolve2(csvPath);
  const raw = await readFile3(absCsvPath, "utf8");
  const rows = parseCsvObjects(raw);
  const csvDir = dirname3(absCsvPath);
  const batchCsvPath = join4(csvDir, "\u6279\u6B21.csv");
  const batchRows = await exists(batchCsvPath) ? parseCsvObjects(await readFile3(batchCsvPath, "utf8")) : [];
  let imported = 0;
  let updated = 0;
  let skipped_duplicates = 0;
  let batch_rules_merged = 0;
  for (const row of rows) {
    const company = (row["\u4F01\u4E1A"] ?? row.company ?? "").trim();
    const role = (row["\u5C97\u4F4D"] ?? row.role ?? "").trim();
    if (!company || !role) continue;
    const batch = (row["\u6279\u6B21"] ?? row.batch ?? "").trim();
    const department = (row["\u90E8\u95E8\u6216\u56E2\u961F"] ?? row.department ?? "").trim();
    const extId = (row["\u804C\u4F4DID"] ?? row.external_job_id ?? "").trim();
    const location = (row["\u5DE5\u4F5C\u5730"] ?? row.location ?? "").trim();
    const sourceUrl = (row["\u5C97\u4F4D\u94FE\u63A5"] ?? row.source_url ?? "").trim();
    const verifiedAt = (row["\u6838\u5BF9\u65E5\u671F"] ?? row.verified_at ?? "").trim();
    const sourceDate = (row["\u6765\u6E90\u65E5\u671F"] ?? "").trim();
    const deadline = (row["\u622A\u6B62\u65E5"] ?? row.deadline ?? "").trim();
    const followUpOn = (row["\u8DDF\u8FDB\u65E5"] ?? row.follow_up_on ?? "").trim();
    const nextAction = (row["\u4E0B\u4E00\u6B65"] ?? row.next_action ?? "").trim();
    const appliedAt = (row["\u6295\u9012\u65E5\u671F"] ?? row.applied_at ?? "").trim();
    const stageRaw = (row["\u6295\u9012\u8FDB\u5EA6"] ?? row.stage ?? "").trim();
    const stage = mapLegacyStage(stageRaw);
    const availability = mapLegacyAvailability(row["\u5F53\u524D\u72B6\u6001"] ?? row.availability ?? "");
    const assessment = (row["\u5339\u914D\u70B9\u4E0E\u7F3A\u53E3"] ?? row.assessment ?? "").trim();
    const receipt = (row["\u56DE\u6267\u6216\u53CD\u9988"] ?? "").trim();
    const channel = (row["\u9996\u9009\u6295\u9012\u65B9\u5F0F"] ?? "").trim();
    const channelSource = (row["\u6E20\u9053\u51FA\u5904"] ?? row.channel_source ?? "").trim();
    const referralEntry = (row["\u56E2\u961F\u516C\u5F00\u90AE\u7BB1\u6216\u5185\u63A8\u5165\u53E3"] ?? row.referral_entry ?? "").trim();
    const relJd = (row["\u5386\u53F2JD"] ?? "").trim();
    const resumeField = (row["\u7B80\u5386\u4E0E\u4F5C\u54C1"] ?? "").trim();
    let jdText;
    if (relJd) {
      const candidatePath = resolve2(csvDir, relJd);
      if (await exists(candidatePath)) {
        jdText = await readFile3(candidatePath, "utf8");
      }
    }
    const ruleParts = [];
    if (row["\u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42"]) ruleParts.push(`- \u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42\uFF1A${row["\u6BD5\u4E1A\u53CA\u4E13\u4E1A\u8981\u6C42"]}`);
    if (row["\u5230\u5C97\u4E0E\u51FA\u52E4"]) ruleParts.push(`- \u5230\u5C97\u4E0E\u51FA\u52E4\uFF1A${row["\u5230\u5C97\u4E0E\u51FA\u52E4"]}`);
    if (row["\u8F6C\u6B63\u6761\u4EF6"]) ruleParts.push(`- \u8F6C\u6B63\u6761\u4EF6\uFF1A${row["\u8F6C\u6B63\u6761\u4EF6"]}`);
    if (row["\u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F"]) ruleParts.push(`- \u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F\uFF1A${row["\u6807\u9898\u9644\u4EF6\u53CA\u6295\u9012\u987A\u5E8F"]}`);
    const matchingBatchLines = batchRows.filter((b) => (b["\u4F01\u4E1A"] ?? "").trim() === company).filter((b) => {
      const year = (b["\u5C4A\u522B"] ?? "").trim();
      return !year || year === "\u5F85\u6838\u5B9E" || !batch || batch.includes(year);
    }).map(formatBatchRuleLine).filter(Boolean);
    if (matchingBatchLines.length > 0) {
      ruleParts.push(...matchingBatchLines);
      batch_rules_merged += matchingBatchLines.length;
    }
    const res = await upsertJob(workspaceRoot, {
      company,
      batch,
      department,
      role,
      location,
      source_url: sourceUrl,
      external_job_id: extId,
      verified_at: verifiedAt,
      availability,
      assessment,
      stage,
      deadline,
      follow_up_on: followUpOn,
      next_action: nextAction,
      channel,
      channel_source: channelSource,
      referral_entry: referralEntry,
      applied_at: appliedAt,
      jd_text: jdText,
      source_date: sourceDate || verifiedAt || void 0,
      rules: ruleParts.length > 0 ? ruleParts.join("\n") : void 0,
      historical_resume_note: stage !== "exploring" && stage !== "preparing" && !resumeField ? "\u672A\u77E5\uFF08\u5BFC\u5165\u8BB0\u5F55\u672A\u9644\u5386\u53F2\u63D0\u4EA4\u7248\u7B80\u5386\uFF0C\u4E0D\u53EF\u7528\u5F53\u524D\u8349\u7A3F\u8865\u9020\uFF09" : resumeField || void 0,
      receipt_note: receipt || void 0,
      preserve_manual: true
    });
    if (res.status === "created") imported++;
    else if (res.status === "updated") updated++;
    else skipped_duplicates++;
  }
  return { imported, updated, skipped_duplicates, total_rows: rows.length, batch_rules_merged };
}

// src/core/tool-specs.ts
var CORE_TOOL_SPECS = [
  {
    name: "career_upsert_job",
    description: '\u4FDD\u5B58\u6216\u66F4\u65B0\u5C97\u4F4D\u4E0E\u539F\u6587\u6863\u6848\u5230 career/jobs/jobs.csv \u53CA dossiers/<job_key>.md\u3002\u6309 (company, batch, external_job_id) \u6216\u540C\u6279\u6B21\u89C4\u8303\u5316 URL \u5339\u914D\uFF0C\u540C\u540D\u7F3A\u6807\u8BC6\u65F6\u8FD4\u56DE possible_duplicate \u800C\u4E0D\u81EA\u52A8\u5408\u5E76\uFF1Bstage="applied" \u65F6\u7EDF\u4E00\u8D70\u5F52\u6863\u6D41\u7A0B\u3002',
    inputSchema: {
      type: "object",
      properties: {
        job_key: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u7A33\u5B9A\u952E\u3002" },
        company: { type: "string", description: "\u4F01\u4E1A\u540D\u79F0\u3002" },
        batch: { type: "string", description: "\u62DB\u8058\u6279\u6B21\uFF0C\u5982 2027\u79CB\u62DB\u30012027\u6625\u62DB\u3001\u65E5\u5E38\u5B9E\u4E60\u3002" },
        department: { type: "string", description: "\u90E8\u95E8\u6216\u56E2\u961F\u3002" },
        role: { type: "string", description: "\u5C97\u4F4D\u540D\u79F0\u3002" },
        location: { type: "string", description: "\u5DE5\u4F5C\u5730\u70B9\u3002" },
        source_url: { type: "string", description: "\u516C\u5F00\u62DB\u8058\u8BE6\u60C5\u9875\u94FE\u63A5\uFF08\u4FDD\u7559\u5C97\u4F4D ID \u67E5\u8BE2\u53C2\u6570\u548C hash \u7247\u6BB5\uFF09\u3002" },
        external_job_id: { type: "string", description: "\u4F01\u4E1A\u5B98\u7F51\u804C\u4F4D ID\u3002" },
        verified_at: { type: "string", description: "\u6210\u529F\u6838\u5B9E\u65E5\u671F YYYY-MM-DD\uFF08\u5931\u8D25\u590D\u67E5\u8BF7\u52FF\u4F20\uFF09\u3002" },
        availability: { type: "string", enum: ["unknown", "open", "closed"], description: "\u5C97\u4F4D\u5F00\u653E\u72B6\u6001\u3002" },
        assessment: { type: "string", description: "\u7B80\u77ED\u5224\u65AD\uFF0C\u4E0D\u6253\u56FA\u5B9A\u5339\u914D\u5206\u3002" },
        stage: {
          type: "string",
          enum: ["exploring", "preparing", "applied", "interview", "offer", "rejected", "withdrawn"],
          description: "\u6C42\u804C\u8FDB\u5EA6\u9636\u6BB5\u3002"
        },
        followed: { type: "boolean", description: "\u662F\u5426\u5173\u6CE8\u3002" },
        deadline: { type: "string", description: "\u622A\u6B62\u65E5\u671F YYYY-MM-DD\u3002" },
        follow_up_on: { type: "string", description: "\u8DDF\u8FDB\u65E5\u671F YYYY-MM-DD\u3002" },
        next_action: { type: "string", description: "\u552F\u4E00\u7A81\u51FA\u4E0B\u4E00\u6B65\u5EFA\u8BAE\u3002" },
        channel: { type: "string", description: "\u6295\u9012\u6E20\u9053\uFF08\u5B98\u7F51/\u5185\u63A8/\u90AE\u7BB1\u7B49\uFF09\u3002" },
        channel_source: { type: "string", description: "\u6E20\u9053\u51FA\u5904\u3002" },
        referral_entry: { type: "string", description: "\u56E2\u961F\u516C\u5F00\u90AE\u7BB1\u6216\u5185\u63A8\u5165\u53E3\u3002" },
        applied_at: { type: "string", description: "\u6295\u9012\u65E5\u671F YYYY-MM-DD\u3002" },
        jd_text: { type: "string", description: "JD \u539F\u6587\u6216\u5173\u952E\u6BB5\u843D\u3002" },
        rules: { type: "string", description: "\u5F53\u6279\u6821\u62DB\u89C4\u5219\u3001\u5FD7\u613F\u4E92\u65A5\u4E0E\u786C\u6761\u4EF6\u3002" },
        deduction: { type: "string", description: "\u65E5\u5E38\u5DE5\u4F5C\u63A8\u6F14\u4E0E\u8BC1\u636E\u7F3A\u53E3\u3002" },
        comparison: { type: "string", description: "\u591A\u5C97\u5BF9\u7167\u53CD\u9988\u3002" },
        source_date: { type: "string", description: "\u539F\u6587\u91C7\u96C6\u65E5\u671F YYYY-MM-DD\u3002" },
        verification_failed: { type: "boolean", description: "\u590D\u67E5\u5931\u8D25\u65F6\u8BBE\u4E3A true\uFF0C\u4FDD\u7559\u65E7\u539F\u6587\u4E0E\u4E0A\u6B21\u6838\u9A8C\u65E5\uFF0C\u4E0D\u6807\u8BB0\u5173\u95ED\u3002" },
        failure_note: { type: "string", description: "\u590D\u67E5\u5931\u8D25\u539F\u56E0\u8BF4\u660E\u3002" },
        receipt_note: { type: "string", description: "\u56DE\u6267\u6216\u53CD\u9988\u5907\u6CE8\u3002" },
        allow_duplicate: { type: "boolean", description: "\u4EC5\u5728\u7528\u6237\u660E\u786E\u786E\u8BA4\u662F\u4E24\u4E2A\u72EC\u7ACB\u5C97\u4F4D\u65F6\u8BBE\u4E3A true\u3002" }
      },
      required: ["company", "role"]
    },
    dshParameters: {
      job_key: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u7A33\u5B9A\u952E\u3002" },
      company: { type: "string", required: true, description: "\u4F01\u4E1A\u540D\u79F0\u3002" },
      batch: { type: "string", description: "\u62DB\u8058\u6279\u6B21\uFF0C\u5982 2027\u79CB\u62DB\u30012027\u6625\u62DB\u3001\u65E5\u5E38\u5B9E\u4E60\u3002" },
      department: { type: "string", description: "\u90E8\u95E8\u6216\u56E2\u961F\u3002" },
      role: { type: "string", required: true, description: "\u5C97\u4F4D\u540D\u79F0\u3002" },
      location: { type: "string", description: "\u5DE5\u4F5C\u5730\u70B9\u3002" },
      source_url: { type: "string", description: "\u516C\u5F00\u62DB\u8058\u8BE6\u60C5\u9875\u94FE\u63A5\uFF08\u4FDD\u7559\u5C97\u4F4D ID \u67E5\u8BE2\u53C2\u6570\u548C hash \u7247\u6BB5\uFF09\u3002" },
      external_job_id: { type: "string", description: "\u4F01\u4E1A\u5B98\u7F51\u804C\u4F4D ID\u3002" },
      verified_at: { type: "string", description: "\u6210\u529F\u6838\u5B9E\u65E5\u671F YYYY-MM-DD\uFF08\u5931\u8D25\u590D\u67E5\u8BF7\u52FF\u4F20\uFF09\u3002" },
      availability: { type: "string", enum: ["unknown", "open", "closed"], description: "\u5C97\u4F4D\u5F00\u653E\u72B6\u6001\u3002" },
      assessment: { type: "string", description: "\u7B80\u77ED\u5224\u65AD\uFF0C\u4E0D\u6253\u56FA\u5B9A\u5339\u914D\u5206\u3002" },
      stage: {
        type: "string",
        enum: ["exploring", "preparing", "applied", "interview", "offer", "rejected", "withdrawn"],
        description: "\u6C42\u804C\u8FDB\u5EA6\u9636\u6BB5\u3002"
      },
      followed: { type: "boolean", description: "\u662F\u5426\u5173\u6CE8\u3002" },
      deadline: { type: "string", description: "\u622A\u6B62\u65E5\u671F YYYY-MM-DD\u3002" },
      follow_up_on: { type: "string", description: "\u8DDF\u8FDB\u65E5\u671F YYYY-MM-DD\u3002" },
      next_action: { type: "string", description: "\u552F\u4E00\u7A81\u51FA\u4E0B\u4E00\u6B65\u5EFA\u8BAE\u3002" },
      channel: { type: "string", description: "\u6295\u9012\u6E20\u9053\uFF08\u5B98\u7F51/\u5185\u63A8/\u90AE\u7BB1\u7B49\uFF09\u3002" },
      channel_source: { type: "string", description: "\u6E20\u9053\u51FA\u5904\u3002" },
      referral_entry: { type: "string", description: "\u56E2\u961F\u516C\u5F00\u90AE\u7BB1\u6216\u5185\u63A8\u5165\u53E3\u3002" },
      applied_at: { type: "string", description: "\u6295\u9012\u65E5\u671F YYYY-MM-DD\u3002" },
      jd_text: { type: "string", description: "JD \u539F\u6587\u6216\u5173\u952E\u6BB5\u843D\u3002" },
      rules: { type: "string", description: "\u5F53\u6279\u6821\u62DB\u89C4\u5219\u3001\u5FD7\u613F\u4E92\u65A5\u4E0E\u786C\u6761\u4EF6\u3002" },
      deduction: { type: "string", description: "\u65E5\u5E38\u5DE5\u4F5C\u63A8\u6F14\u4E0E\u8BC1\u636E\u7F3A\u53E3\u3002" },
      comparison: { type: "string", description: "\u591A\u5C97\u5BF9\u7167\u53CD\u9988\u3002" },
      source_date: { type: "string", description: "\u539F\u6587\u91C7\u96C6\u65E5\u671F YYYY-MM-DD\u3002" },
      verification_failed: { type: "boolean", description: "\u590D\u67E5\u5931\u8D25\u65F6\u8BBE\u4E3A true\uFF0C\u4FDD\u7559\u65E7\u539F\u6587\u4E0E\u4E0A\u6B21\u6838\u9A8C\u65E5\uFF0C\u4E0D\u6807\u8BB0\u5173\u95ED\u3002" },
      failure_note: { type: "string", description: "\u590D\u67E5\u5931\u8D25\u539F\u56E0\u8BF4\u660E\u3002" },
      receipt_note: { type: "string", description: "\u56DE\u6267\u6216\u53CD\u9988\u5907\u6CE8\u3002" },
      allow_duplicate: { type: "boolean", description: "\u4EC5\u5728\u7528\u6237\u660E\u786E\u786E\u8BA4\u662F\u4E24\u4E2A\u72EC\u7ACB\u5C97\u4F4D\u65F6\u8BBE\u4E3A true\u3002" }
    },
    async execute(workspaceRoot, args) {
      return stripUndefinedDeep(await upsertJob(workspaceRoot, args));
    }
  },
  {
    name: "career_update_status",
    description: '\u6309 job_key \u66F4\u65B0\u5C97\u4F4D\u7684\u5173\u6CE8\u3001\u8FDB\u5EA6\u3001\u5F00\u653E\u72B6\u6001\u3001\u8DDF\u8FDB\u65E5\u671F\u548C\u4E0B\u4E00\u6B65\u3002\u82E5 stage="applied" \u6216 mark_applied=true\uFF0C\u81EA\u52A8\u8D70\u4E00\u6B21\u5B8C\u6210\u7684\u5F52\u6863\u6D41\u7A0B\u3002',
    inputSchema: {
      type: "object",
      properties: {
        job_key: { type: "string", description: "\u76EE\u6807\u5C97\u4F4D\u7A33\u5B9A\u952E\u3002" },
        followed: { type: "boolean", description: "\u5173\u6CE8\u72B6\u6001\u3002" },
        stage: {
          type: "string",
          enum: ["exploring", "preparing", "applied", "interview", "offer", "rejected", "withdrawn"],
          description: "\u65B0\u8FDB\u5EA6\u9636\u6BB5\u3002"
        },
        availability: { type: "string", enum: ["unknown", "open", "closed"], description: "\u5C97\u4F4D\u5F00\u653E\u72B6\u6001\u3002" },
        assessment: { type: "string", description: "\u7B80\u77ED\u5224\u65AD\u3002" },
        deadline: { type: "string", description: "\u622A\u6B62\u65E5\u671F YYYY-MM-DD\u3002" },
        follow_up_on: { type: "string", description: "\u8DDF\u8FDB\u65E5\u671F YYYY-MM-DD\u3002" },
        next_action: { type: "string", description: "\u4E0B\u4E00\u6B65\u3002" },
        mark_applied: { type: "boolean", description: "\u8BBE\u4E3A true \u65F6\u8C03\u7528\u5F52\u6863\u903B\u8F91\u3002" },
        applied_at: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u6295\u9012\u65E5\u671F\u3002" }
      },
      required: ["job_key"]
    },
    dshParameters: {
      job_key: { type: "string", required: true, description: "\u76EE\u6807\u5C97\u4F4D\u7A33\u5B9A\u952E\u3002" },
      followed: { type: "boolean", description: "\u5173\u6CE8\u72B6\u6001\u3002" },
      stage: {
        type: "string",
        enum: ["exploring", "preparing", "applied", "interview", "offer", "rejected", "withdrawn"],
        description: "\u65B0\u8FDB\u5EA6\u9636\u6BB5\u3002"
      },
      availability: { type: "string", enum: ["unknown", "open", "closed"], description: "\u5C97\u4F4D\u5F00\u653E\u72B6\u6001\u3002" },
      assessment: { type: "string", description: "\u7B80\u77ED\u5224\u65AD\u3002" },
      deadline: { type: "string", description: "\u622A\u6B62\u65E5\u671F YYYY-MM-DD\u3002" },
      follow_up_on: { type: "string", description: "\u8DDF\u8FDB\u65E5\u671F YYYY-MM-DD\u3002" },
      next_action: { type: "string", description: "\u4E0B\u4E00\u6B65\u3002" },
      mark_applied: { type: "boolean", description: "\u8BBE\u4E3A true \u65F6\u8C03\u7528\u5F52\u6863\u903B\u8F91\u3002" },
      applied_at: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u6295\u9012\u65E5\u671F\u3002" }
    },
    async execute(workspaceRoot, args) {
      const a = args;
      if (a.mark_applied || a.stage === "applied") {
        const app = await recordApplication(workspaceRoot, {
          job_key: a.job_key,
          applied_at: a.applied_at
        });
        const statusRes = await updateJobStatus(workspaceRoot, {
          job_key: a.job_key,
          followed: a.followed,
          availability: a.availability,
          assessment: a.assessment,
          deadline: a.deadline,
          follow_up_on: a.follow_up_on,
          next_action: a.next_action
        });
        return stripUndefinedDeep({ application: app, status: statusRes });
      }
      return stripUndefinedDeep(
        await updateJobStatus(workspaceRoot, {
          job_key: a.job_key,
          followed: a.followed,
          stage: a.stage,
          availability: a.availability,
          assessment: a.assessment,
          deadline: a.deadline,
          follow_up_on: a.follow_up_on,
          next_action: a.next_action
        })
      );
    }
  },
  {
    name: "career_validate_resume",
    description: "\u6821\u9A8C v1.0 \u7B80\u5386 YAML\uFF0C\u6309\u539F\u59CB\u5B57\u8282\u8BA1\u7B97 resume_sha256 \u5E76\u7528\u5171\u4EAB\u539F\u59CB\u7D22\u5F15\u5B9A\u4F4D JSON Pointer\uFF0C\u6838\u5BF9\u7ECF\u5386\u6E90\u6587\u4EF6\u975E\u7A7A\u6458\u5F55\u540E\u539F\u5B50\u5199\u5165\u540C\u540D .evidence.json\u3002\u672A\u8986\u76D6\u7684\u53EF\u89C1\u7B80\u4ECB\u4E0E\u7ECF\u5386\u8981\u70B9\u5217\u5165 evidence.needs_review\u3002verified \u53EA\u8868\u793A\u539F\u53E5\u4E0E\u6765\u6E90\u6458\u5F55\u5339\u914D\uFF0C\u9648\u8FF0\u542B\u4E49\u4ECD\u9700\u5BA1\u6838\u3002",
    inputSchema: {
      type: "object",
      properties: {
        job_key: { type: "string", description: "\u5C97\u4F4D\u952E\u3002" },
        resume_path: { type: "string", description: "\u53EF\u9009\uFF0C\u76F8\u5BF9\u5DE5\u4F5C\u533A\u7684\u7B80\u5386\u8DEF\u5F84\uFF0C\u9ED8\u8BA4 career/resumes/<job_key>.resume.yml\u3002" },
        claims: {
          type: "array",
          description: "\u9700\u8981\u6838\u9A8C\u51FA\u5904\u7684\u9648\u8FF0\u5217\u8868\uFF08\u4EC5\u4F20 text\u3001\u53EF\u9009 itemName/sectionId \u4E0E sources[{id, quote}]\uFF09\u3002",
          items: { type: "object" }
        },
        excluded: {
          type: "array",
          description: "\u56E0\u7F3A\u5C11\u8BC1\u636E\u800C\u88AB\u62E6\u622A\u672A\u91C7\u7EB3\u7684\u9648\u8FF0\u5217\u8868\uFF08{text, reason}\uFF09\u3002",
          items: { type: "object" }
        }
      },
      required: ["job_key"]
    },
    dshParameters: {
      job_key: { type: "string", required: true, description: "\u5C97\u4F4D\u952E\u3002" },
      resume_path: { type: "string", description: "\u53EF\u9009\uFF0C\u76F8\u5BF9\u5DE5\u4F5C\u533A\u7684\u7B80\u5386\u8DEF\u5F84\uFF0C\u9ED8\u8BA4 career/resumes/<job_key>.resume.yml\u3002" },
      claims: {
        type: "array",
        description: "\u9700\u8981\u6838\u9A8C\u51FA\u5904\u7684\u9648\u8FF0\u5217\u8868\uFF08\u4EC5\u4F20 text\u3001\u53EF\u9009 itemName/sectionId \u4E0E sources[{id, quote}]\uFF09\u3002"
      },
      excluded: {
        type: "array",
        description: "\u56E0\u7F3A\u5C11\u8BC1\u636E\u800C\u88AB\u62E6\u622A\u672A\u91C7\u7EB3\u7684\u9648\u8FF0\u5217\u8868\uFF08{text, reason}\uFF09\u3002"
      }
    },
    async execute(workspaceRoot, args) {
      const a = args;
      return stripUndefinedDeep(await validateResumeAndWriteEvidence(workspaceRoot, a));
    }
  },
  {
    name: "career_record_application",
    description: "\u4E00\u6B21\u5B8C\u6210\u6295\u9012\u5F52\u6863\uFF1A\u9996\u6B21\u5F52\u6863\u51BB\u7ED3 jd.md / resume.yml / evidence.json / \u53EF\u9009 PDF\uFF1B\u540C\u6B21\u7533\u8BF7\u652F\u6301\u8865\u4F20 PDF \u6216\u5E42\u7B49\u8FFD\u52A0\u53CD\u9988\uFF1B\u663E\u5F0F reapply=true \u65F6\u65B0\u5EFA\u7533\u8BF7 ID\uFF08\u5E26\u5DF2\u6709 application_id \u91CD\u8BD5\u4FDD\u6301\u5E42\u7B49\uFF09\u3002",
    inputSchema: {
      type: "object",
      properties: {
        job_key: { type: "string", description: "\u76EE\u6807\u5C97\u4F4D\u7A33\u5B9A\u952E\u3002" },
        application_id: { type: "string", description: "\u53EF\u9009\uFF0C\u91CD\u8BD5\u6216\u8865\u4EF6\u65F6\u4F20\u5165\u539F\u7533\u8BF7 ID\u3002" },
        applied_at: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u6295\u9012\u65E5\u671F\u3002" },
        resume_path: { type: "string", description: "\u53EF\u9009\uFF0C\u6307\u5B9A\u5BF9\u5E94\u7684\u7B80\u5386\u8DEF\u5F84\u3002" },
        pdf_path: { type: "string", description: "\u53EF\u9009\uFF0C\u5B9E\u9645\u63D0\u4EA4 PDF \u8DEF\u5F84\uFF08\u5DE5\u4F5C\u533A\u5185\uFF09\u3002" },
        is_submitted_artifact: { type: "boolean", description: "\u4EC5\u7528\u6237\u660E\u786E\u6307\u8BA4\u8BE5\u6587\u4EF6\u4E3A\u5B9E\u9645\u63D0\u4EA4\u4EF6\u65F6\u8BBE\u4E3A true\u3002" },
        note: { type: "string", description: "\u53EF\u9009\u5907\u6CE8\u6216\u56DE\u6267\uFF08\u5E42\u7B49\u8FFD\u52A0\uFF09\u3002" },
        reapply: { type: "boolean", description: "\u4EC5\u5728\u7528\u6237\u660E\u786E\u8868\u793A\u518D\u6B21\u6295\u9012\u8BE5\u5C97\u65F6\u8BBE\u4E3A true\u3002" }
      },
      required: ["job_key"]
    },
    dshParameters: {
      job_key: { type: "string", required: true, description: "\u76EE\u6807\u5C97\u4F4D\u7A33\u5B9A\u952E\u3002" },
      application_id: { type: "string", description: "\u53EF\u9009\uFF0C\u91CD\u8BD5\u6216\u8865\u4EF6\u65F6\u4F20\u5165\u539F\u7533\u8BF7 ID\u3002" },
      applied_at: { type: "string", description: "\u53EF\u9009\uFF0C\u5DF2\u77E5\u6295\u9012\u65E5\u671F\u3002" },
      resume_path: { type: "string", description: "\u53EF\u9009\uFF0C\u6307\u5B9A\u5BF9\u5E94\u7684\u7B80\u5386\u8DEF\u5F84\u3002" },
      pdf_path: { type: "string", description: "\u53EF\u9009\uFF0C\u5B9E\u9645\u63D0\u4EA4 PDF \u8DEF\u5F84\uFF08\u5DE5\u4F5C\u533A\u5185\uFF09\u3002" },
      is_submitted_artifact: { type: "boolean", description: "\u4EC5\u7528\u6237\u660E\u786E\u6307\u8BA4\u8BE5\u6587\u4EF6\u4E3A\u5B9E\u9645\u63D0\u4EA4\u4EF6\u65F6\u8BBE\u4E3A true\u3002" },
      note: { type: "string", description: "\u53EF\u9009\u5907\u6CE8\u6216\u56DE\u6267\uFF08\u5E42\u7B49\u8FFD\u52A0\uFF09\u3002" },
      reapply: { type: "boolean", description: "\u4EC5\u5728\u7528\u6237\u660E\u786E\u8868\u793A\u518D\u6B21\u6295\u9012\u8BE5\u5C97\u65F6\u8BBE\u4E3A true\u3002" }
    },
    async execute(workspaceRoot, args) {
      return stripUndefinedDeep(
        await recordApplication(workspaceRoot, args)
      );
    }
  }
];

// src/mcp/server.ts
import { createInterface } from "node:readline";
var MCP_PROTOCOL_VERSION = "2024-11-05";
var MCP_SERVER_INFO = {
  name: "career-compass",
  version: "0.2.0"
};
async function handleMcpRequest(req, workspaceRoot) {
  const isNotification = req.id === void 0;
  if (req.method === "notifications/initialized" || req.method === "initialized") {
    return null;
  }
  if (req.method === "initialize") {
    if (isNotification) return null;
    return {
      jsonrpc: "2.0",
      id: req.id ?? null,
      result: {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: MCP_SERVER_INFO
      }
    };
  }
  if (req.method === "ping") {
    if (isNotification) return null;
    return { jsonrpc: "2.0", id: req.id ?? null, result: {} };
  }
  if (req.method === "tools/list") {
    if (isNotification) return null;
    return {
      jsonrpc: "2.0",
      id: req.id ?? null,
      result: {
        tools: CORE_TOOL_SPECS.map((spec) => ({
          name: spec.name,
          description: spec.description,
          inputSchema: spec.inputSchema
        }))
      }
    };
  }
  if (req.method === "tools/call") {
    if (isNotification) return null;
    const params = req.params ?? {};
    const toolName = typeof params.name === "string" ? params.name : "";
    const toolArgs = params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments) ? params.arguments : {};
    const spec = CORE_TOOL_SPECS.find((t) => t.name === toolName);
    if (!spec) {
      return {
        jsonrpc: "2.0",
        id: req.id ?? null,
        error: { code: -32602, message: `Unknown tool: ${toolName}` }
      };
    }
    try {
      const value = stripUndefinedDeep(await spec.execute(workspaceRoot, toolArgs));
      return {
        jsonrpc: "2.0",
        id: req.id ?? null,
        result: {
          content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
          structuredContent: value
        }
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        jsonrpc: "2.0",
        id: req.id ?? null,
        result: {
          isError: true,
          content: [{ type: "text", text: message }]
        }
      };
    }
  }
  if (isNotification) return null;
  return {
    jsonrpc: "2.0",
    id: req.id ?? null,
    error: { code: -32601, message: `Method not found: ${req.method}` }
  };
}
function startMcpServer(workspaceRoot) {
  const rl = createInterface({
    input: process.stdin,
    crlfDelay: Infinity
  });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      const errResp = {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" }
      };
      process.stdout.write(`${JSON.stringify(errResp)}
`);
      return;
    }
    const response = await handleMcpRequest(parsed, workspaceRoot);
    if (response !== null) {
      process.stdout.write(`${JSON.stringify(response)}
`);
    }
  });
  rl.on("close", () => {
    process.exit(0);
  });
}

// src/resume/inspect-layout.ts
import { execFile, execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir as mkdir3, mkdtemp, readFile as readFile4, rm as rm3, writeFile as writeFile3 } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname as dirname4, isAbsolute as isAbsolute2, join as join5, resolve as resolve3 } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var MACOS_CHROME_CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
];
var PATH_CHROME_CANDIDATES = [
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser"
];
function detectChromeExecutable(env = process.env) {
  if (env.CHROME_PATH !== void 0) {
    const explicit = env.CHROME_PATH.trim();
    return explicit && existsSync(explicit) ? explicit : null;
  }
  for (const candidate of MACOS_CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate;
  }
  for (const bin of PATH_CHROME_CANDIDATES) {
    try {
      const out = execFileSync("which", [bin], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"]
      }).trim();
      if (out && existsSync(out)) return out;
    } catch {
    }
  }
  return null;
}
function buildMeasureScript(usableHeightPx, pageHeightPx) {
  return `<script>
(async function () {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch (_) {}

  var paper = document.querySelector('.paper');
  var blocks = paper ? Array.from(paper.children) : [];
  var usableHeight = ${usableHeightPx};
  var pageHeight = ${pageHeightPx};

  var metas = blocks.map(function (el, index) {
    var h = Math.max(el.offsetHeight || 0, el.scrollHeight || 0);
    return {
      index: index,
      height: h,
      sectionId: el.dataset ? (el.dataset.sectionId || null) : null
    };
  });

  var units = [];
  var i = 0;
  while (i < metas.length) {
    if (!metas[i].sectionId) {
      units.push({ type: 'single', index: metas[i].index, height: metas[i].height });
      i++;
      continue;
    }
    var sectionId = metas[i].sectionId;
    var indices = [];
    var heights = [];
    while (i < metas.length && metas[i].sectionId === sectionId) {
      indices.push(metas[i].index);
      heights.push(metas[i].height);
      i++;
    }
    var total = heights.reduce(function (a, b) { return a + b; }, 0);
    units.push({ type: 'section', sectionId: sectionId, indices: indices, heights: heights, totalHeight: total });
  }

  var pages = [];
  var pageStartIdx = 0;
  var currentHeight = 0;
  function startNewPage(nextIdx) {
    if (nextIdx > pageStartIdx) pages.push({ startIdx: pageStartIdx, endIdx: nextIdx });
    pageStartIdx = nextIdx;
    currentHeight = 0;
  }

  for (var u = 0; u < units.length; u++) {
    var unit = units[u];
    if (unit.type === 'single') {
      if (unit.index > pageStartIdx && currentHeight + unit.height > usableHeight) {
        startNewPage(unit.index);
      }
      currentHeight += unit.height;
      continue;
    }
    if (currentHeight + unit.totalHeight <= usableHeight) {
      currentHeight += unit.totalHeight;
      continue;
    }
    for (var j = 0; j < unit.indices.length; j++) {
      var idx = unit.indices[j];
      var h = unit.heights[j];
      if (idx > pageStartIdx && currentHeight + h > usableHeight) {
        startNewPage(idx);
      }
      currentHeight += h;
    }
  }
  if (pageStartIdx < metas.length) {
    pages.push({ startIdx: pageStartIdx, endIdx: metas.length });
  }

  var contentHeightPx = Math.round(metas.reduce(function (a, b) { return a + b.height; }, 0));
  var overflowPx = Math.max(0, Math.ceil(contentHeightPx - usableHeight));
  var pageCount = Math.max(1, pages.length);
  if (overflowPx > 0 && pageCount < 2) pageCount = 2;
  var fillRatio = usableHeight > 0 ? Number((contentHeightPx / usableHeight).toFixed(3)) : 0;

  var orphanBullets = [];
  var bulletNodes = document.querySelectorAll('.bullets li > span:last-child');
  for (var b = 0; b < bulletNodes.length; b++) {
    var span = bulletNodes[b];
    var containerWidth = span.getBoundingClientRect().width;
    if (containerWidth <= 0) continue;
    var range = document.createRange();
    range.selectNodeContents(span);
    var rects = Array.from(range.getClientRects()).filter(function (r) { return r.width > 1 && r.height > 1; });
    if (rects.length < 2) continue;
    var lines = [];
    for (var r = 0; r < rects.length; r++) {
      var rect = rects[r];
      var rectTop = rect.top;
      var rectBottom = rect.bottom !== undefined ? rect.bottom : (rect.top + rect.height);
      var midY = (rectTop + rectBottom) / 2;
      var matched = null;
      for (var l = 0; l < lines.length; l++) {
        var line = lines[l];
        var lineHeight = line.bottom - line.top;
        var lineMidY = (line.top + line.bottom) / 2;
        if (Math.abs(midY - lineMidY) <= Math.max(rect.height, lineHeight) * 0.5) {
          matched = line;
          break;
        }
      }
      if (!matched) {
        lines.push({ left: rect.left, right: rect.right, top: rectTop, bottom: rectBottom });
      } else {
        matched.left = Math.min(matched.left, rect.left);
        matched.right = Math.max(matched.right, rect.right);
        matched.top = Math.min(matched.top, rectTop);
        matched.bottom = Math.max(matched.bottom, rectBottom);
      }
    }
    lines.sort(function (a, c) { return a.top - c.top; });
    if (lines.length < 2) continue;
    var last = lines[lines.length - 1];
    var lastWidth = Math.max(0, last.right - last.left);
    var ratio = Number((lastWidth / containerWidth).toFixed(3));
    if (ratio < 0.22 || lastWidth < 96) {
      var text = (span.textContent || '').replace(/\\s+/g, ' ').trim();
      orphanBullets.push({
        text: text.length > 60 ? text.slice(0, 60) + '\u2026' : text,
        lineCount: lines.length,
        lastLineRatio: ratio
      });
    }
  }

  var existing = document.getElementById('__cc_layout_metrics__');
  if (existing) existing.remove();
  var out = document.createElement('script');
  out.id = '__cc_layout_metrics__';
  out.type = 'application/json';
  out.textContent = JSON.stringify({
    pageCount: pageCount,
    contentHeightPx: contentHeightPx,
    pageHeightPx: pageHeight,
    usableHeightPx: usableHeight,
    fillRatio: fillRatio,
    overflowPx: overflowPx,
    orphanBullets: orphanBullets
  });
  document.body.appendChild(out);
})();
</script>`;
}
function buildRecommendation(pageCount, overflowPx, fillRatio, orphanCount) {
  const orphanHint = orphanCount > 0 ? `\uFF1B\u53E6\u6709 ${orphanCount} \u6761\u5B64\u884C bullet\uFF0C\u5EFA\u8BAE\u5FAE\u8C03\u63AA\u8F9E\u6536\u9F50\u672B\u884C` : "";
  if (pageCount > 1 || overflowPx > 0) {
    if (overflowPx > 0) {
      return `\u8D85\u51FA\u4E00\u9875 ${overflowPx}px\uFF0C\u5EFA\u8BAE\u7CBE\u7B80 1\u20132 \u53E5\u5197\u4F59\u63AA\u8F9E\u540E\u91CD\u8DD1\u6821\u9A8C\u4E0E inspect-layout\uFF0C\u76F4\u5230\u9ED8\u8BA4\u6863\u521A\u597D 1 \u9875${orphanHint}`;
    }
    return `\u5F53\u524D\u5206\u4E3A ${pageCount} \u9875\uFF0C\u5EFA\u8BAE\u7CBE\u7B80\u6B21\u8981\u5185\u5BB9\u540E\u91CD\u6D4B\uFF0C\u76F4\u5230\u9ED8\u8BA4\u6863\u521A\u597D 1 \u9875${orphanHint}`;
  }
  const pct = Math.round(fillRatio * 100);
  if (fillRatio < 0.8) {
    return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF08\u504F\u7A7A\uFF09\uFF0C\u5EFA\u8BAE\u8865\u5F3A\u65D7\u8230\u9879\u76EE\u7684\u52A8\u4F5C\u4E0E\u53EF\u9A8C\u8BC1\u7EC6\u8282\u81F3 85\u201395%${orphanHint}`;
  }
  if (orphanCount > 0) {
    return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF0C\u6709 ${orphanCount} \u6761\u5B64\u884C bullet\uFF0C\u5EFA\u8BAE\u5FAE\u8C03\u63AA\u8F9E\u6536\u9F50\u672B\u884C\u540E\u518D\u4EA4\u4ED8`;
  }
  if (fillRatio >= 0.85) {
    return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF0C0 \u5B64\u884C\uFF0C\u53EF\u76F4\u63A5\u4EA4\u4ED8`;
  }
  return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF0C0 \u5B64\u884C\uFF0C\u53EF\u76F4\u63A5\u4EA4\u4ED8\uFF08\u4E5F\u53EF\u9002\u5EA6\u8865\u5145\u65D7\u8230\u9879\u76EE\u7EC6\u8282\u81F3 85\u201395%\uFF09`;
}
async function inspectResumeLayout(options) {
  const workspaceRoot = resolve3(options.workspaceRoot ?? process.cwd());
  const preset = options.preset ?? "balanced";
  const absResumePath = isAbsolute2(options.resumePath) ? options.resumePath : resolve3(workspaceRoot, options.resumePath);
  if (!existsSync(absResumePath)) {
    return {
      ok: false,
      preset,
      pageHeightPx: Paper.heightPx,
      message: `\u672A\u627E\u5230\u7B80\u5386\u6587\u4EF6\uFF1A${absResumePath}`
    };
  }
  const rawYaml = await readFile4(absResumePath, "utf8");
  const parsed = parseResumeYaml(rawYaml);
  if (!parsed.ok) {
    return {
      ok: false,
      preset,
      pageHeightPx: Paper.heightPx,
      errors: parsed.issues,
      message: "\u7B80\u5386 YAML \u89E3\u6790\u6216\u6821\u9A8C\u5931\u8D25"
    };
  }
  const chromePath = detectChromeExecutable(options.env);
  if (!chromePath) {
    return {
      ok: true,
      browserAvailable: false,
      preset,
      pageHeightPx: Paper.heightPx,
      message: "\u672A\u68C0\u6D4B\u5230\u672C\u673A Chrome / Chromium\uFF08\u53EF\u901A\u8FC7 CHROME_PATH \u6307\u5B9A\uFF09\uFF0C\u5DF2\u8DF3\u8FC7\u771F\u5B9E\u6E32\u67D3\u6D4B\u91CF\u3002"
    };
  }
  const model = compileResumeDocument(parsed.document);
  const layout = applyLayoutPreset(preset);
  const tokens = resolveLayoutTokens(layout);
  const cleanHtml = buildStandalonePrintHtml(model, layout);
  const measuredHtml = cleanHtml.replace(
    "</body>",
    `<style>.paper{min-height:0!important;height:auto!important;}</style>${buildMeasureScript(tokens.page.usableHeightPx, tokens.page.heightPx)}</body>`
  );
  const tempDir = await mkdtemp(join5(tmpdir(), "cc-inspect-"));
  try {
    const htmlPath = join5(tempDir, "resume-measure.html");
    await writeFile3(htmlPath, measuredHtml, "utf8");
    const fileUrl = pathToFileURL(htmlPath).href;
    const { stdout } = await execFileAsync(
      chromePath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--virtual-time-budget=2000",
        `--window-size=${tokens.page.widthPx},${tokens.page.heightPx}`,
        "--dump-dom",
        fileUrl
      ],
      { maxBuffer: 16 * 1024 * 1024, timeout: 3e4 }
    );
    const match = stdout.match(
      /<script[^>]*id="__cc_layout_metrics__"[^>]*>([\s\S]*?)<\/script>/i
    );
    if (!match) {
      return {
        ok: false,
        browserAvailable: true,
        preset,
        pageHeightPx: tokens.page.heightPx,
        message: "\u672A\u80FD\u4ECE\u65E0\u5934\u6D4F\u89C8\u5668 DOM \u4E2D\u8BFB\u53D6\u6392\u7248\u6D4B\u91CF\u7ED3\u679C"
      };
    }
    const rawMetrics = JSON.parse(match[1].trim());
    let resolvedScreenshotPath;
    if (options.screenshotPath) {
      resolvedScreenshotPath = isAbsolute2(options.screenshotPath) ? options.screenshotPath : resolve3(workspaceRoot, options.screenshotPath);
      await mkdir3(dirname4(resolvedScreenshotPath), { recursive: true });
      const cleanPath = join5(tempDir, "resume-shot.html");
      await writeFile3(cleanPath, cleanHtml, "utf8");
      const shotHeight = Math.max(
        tokens.page.heightPx,
        Math.ceil(rawMetrics.contentHeightPx + tokens.page.marginPx * 2)
      );
      await execFileAsync(
        chromePath,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--hide-scrollbars",
          "--virtual-time-budget=2000",
          `--window-size=${tokens.page.widthPx},${shotHeight}`,
          `--screenshot=${resolvedScreenshotPath}`,
          pathToFileURL(cleanPath).href
        ],
        { timeout: 3e4 }
      );
    }
    const recommendation = buildRecommendation(
      rawMetrics.pageCount,
      rawMetrics.overflowPx,
      rawMetrics.fillRatio,
      rawMetrics.orphanBullets.length
    );
    return {
      ok: true,
      browserAvailable: true,
      preset,
      pageCount: rawMetrics.pageCount,
      contentHeightPx: rawMetrics.contentHeightPx,
      pageHeightPx: rawMetrics.pageHeightPx,
      usableHeightPx: rawMetrics.usableHeightPx,
      fillRatio: rawMetrics.fillRatio,
      overflowPx: rawMetrics.overflowPx,
      orphanBullets: rawMetrics.orphanBullets,
      recommendation,
      ...resolvedScreenshotPath ? { screenshotPath: resolvedScreenshotPath } : {}
    };
  } finally {
    await rm3(tempDir, { recursive: true, force: true });
  }
}

// src/web/server.ts
import { createServer } from "node:http";
import { watch } from "node:fs";
import { readdir as readdir2, readFile as readFile5, stat as stat2 } from "node:fs/promises";
import { dirname as dirname5, join as join6, resolve as resolve4 } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

// src/core/commands.ts
var VALID_STAGES2 = /* @__PURE__ */ new Set([
  "exploring",
  "preparing",
  "applied",
  "interview",
  "offer",
  "rejected",
  "withdrawn"
]);
async function executeCareerCommand(workspaceRoot, rawInput) {
  const parts = rawInput.trim().split(/\s+/).filter(Boolean);
  const sub = parts[0];
  if (!sub) {
    return {
      kind: "error",
      text: "Usage: /career <toggle-follow|mark-applied|update-status|import-csv> <args>"
    };
  }
  try {
    switch (sub) {
      case "toggle-follow": {
        const jobKey = parts[1];
        if (!jobKey) return { kind: "error", text: "Missing job_key for toggle-follow." };
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, toggle_follow: true });
        if (res.status !== "updated") {
          return {
            kind: "error",
            text: res.status === "not_found" ? res.message : "Status conflict detected."
          };
        }
        return {
          kind: "success",
          text: `${res.job.job_key}: followed=${String(res.job.followed)}`
        };
      }
      case "mark-applied": {
        const jobKey = parts[1];
        if (!jobKey) return { kind: "error", text: "Missing job_key for mark-applied." };
        const appliedAt = parts[2];
        const res = await recordApplication(workspaceRoot, {
          job_key: jobKey,
          applied_at: appliedAt
        });
        return {
          kind: "success",
          text: `${jobKey}: ${res.status} application ${res.application_id} (stage=${res.job_stage})`
        };
      }
      case "update-status": {
        const jobKey = parts[1];
        const stageRaw = parts[2];
        if (!jobKey || !stageRaw || !VALID_STAGES2.has(stageRaw)) {
          return {
            kind: "error",
            text: "Usage: /career update-status <job_key> <exploring|preparing|applied|interview|offer|rejected|withdrawn>"
          };
        }
        if (stageRaw === "applied") {
          const app = await recordApplication(workspaceRoot, { job_key: jobKey });
          return {
            kind: "success",
            text: `${jobKey}: ${app.status} application ${app.application_id} (stage=${app.job_stage})`
          };
        }
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, stage: stageRaw });
        if (res.status !== "updated") {
          return {
            kind: "error",
            text: res.status === "not_found" ? res.message : "Status conflict detected."
          };
        }
        return {
          kind: "success",
          text: `${res.job.job_key}: stage=${res.job.stage}`
        };
      }
      case "import-csv": {
        const csvPath = rawInput.trim().slice("import-csv".length).trim();
        if (!csvPath) return { kind: "error", text: "Missing CSV path for import-csv." };
        const res = await importLegacyJobsCsv(workspaceRoot, csvPath);
        return {
          kind: "success",
          text: `Imported ${res.imported}, updated ${res.updated}, skipped ${res.skipped_duplicates} (total ${res.total_rows}, batch rules ${res.batch_rules_merged}).`
        };
      }
      default:
        return {
          kind: "error",
          text: `Unknown /career subcommand: ${sub}`
        };
    }
  } catch (error) {
    return {
      kind: "error",
      text: error instanceof Error ? error.message : String(error)
    };
  }
}

// src/web/server.ts
function defaultAssetsDir() {
  if (typeof import.meta.url === "string" && import.meta.url.startsWith("file:")) {
    const here = dirname5(fileURLToPath(import.meta.url));
    if (here.endsWith("/lib") || here.endsWith("\\lib")) {
      return here;
    }
    return resolve4(here, "..", "..", "lib");
  }
  return resolve4(process.cwd(), "lib");
}
function extractYamlDocumentTitle(rawYaml) {
  try {
    const parsed = parseYaml(rawYaml);
    const title = parsed?.document?.title;
    return typeof title === "string" ? title.trim() : "";
  } catch {
    return "";
  }
}
function matchArchivedJob(appDirName, jobsByKey) {
  const withoutDate = appDirName.replace(/^\d{8}-/, "");
  const direct = jobsByKey.get(withoutDate) ?? jobsByKey.get(appDirName);
  if (direct) return direct;
  const withoutSuffix = withoutDate.replace(/-\d+$/, "");
  const suffixMatch = jobsByKey.get(withoutSuffix);
  if (suffixMatch) return suffixMatch;
  for (const [jobKey, job] of jobsByKey) {
    if (withoutDate === jobKey || withoutDate.startsWith(`${jobKey}-`) || appDirName.endsWith(`-${jobKey}`)) {
      return job;
    }
  }
  return null;
}
function formatJobLabel(job) {
  return [job.company, job.role].filter(Boolean).join(" \xB7 ");
}
async function listWorkspaceResumeItems(workspaceRoot) {
  const paths = careerPaths(workspaceRoot);
  const items = [];
  let jobsByKey = /* @__PURE__ */ new Map();
  try {
    const jobs = await readJobs(workspaceRoot);
    jobsByKey = new Map(jobs.map((j) => [j.job_key, j]));
  } catch {
    jobsByKey = /* @__PURE__ */ new Map();
  }
  if (await exists(paths.resumesDir)) {
    const entries = await readdir2(paths.resumesDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !/\.resume\.ya?ml$/i.test(entry.name)) continue;
      const absPath = join6(paths.resumesDir, entry.name);
      const relPath = `career/resumes/${entry.name}`;
      const stem = entry.name.replace(/\.resume\.ya?ml$/i, "");
      let updatedAt = 0;
      try {
        const info = await stat2(absPath);
        updatedAt = info.mtimeMs;
      } catch {
        updatedAt = 0;
      }
      const matchedJob = jobsByKey.get(stem) ?? null;
      let label = matchedJob ? formatJobLabel(matchedJob) : "";
      let usedDocTitle = false;
      if (!label) {
        try {
          const raw = await readFile5(absPath, "utf8");
          const docTitle = extractYamlDocumentTitle(raw);
          if (docTitle) {
            label = docTitle;
            usedDocTitle = true;
          }
        } catch {
        }
      }
      if (!label) label = stem;
      const sublabel = matchedJob ? [matchedJob.batch, matchedJob.location].filter(Boolean).join(" \xB7 ") || "\u7B80\u5386\u8349\u7A3F" : usedDocTitle ? stem : "\u7B80\u5386\u8349\u7A3F";
      items.push({ path: relPath, kind: "draft", label, sublabel, updatedAt });
    }
  }
  if (await exists(paths.applicationsDir)) {
    const dirs = await readdir2(paths.applicationsDir, { withFileTypes: true });
    for (const dir of dirs) {
      if (!dir.isDirectory() || dir.name.startsWith(".tmp-")) continue;
      for (const name of ["resume.yml", "resume.yaml"]) {
        const absPath = join6(paths.applicationsDir, dir.name, name);
        if (!await exists(absPath)) continue;
        const relPath = `career/applications/${dir.name}/${name}`;
        let updatedAt = 0;
        try {
          const info = await stat2(absPath);
          updatedAt = info.mtimeMs;
        } catch {
          updatedAt = 0;
        }
        const matchedJob = matchArchivedJob(dir.name, jobsByKey);
        let label = matchedJob ? formatJobLabel(matchedJob) : "";
        if (!label) {
          try {
            const raw = await readFile5(absPath, "utf8");
            const docTitle = extractYamlDocumentTitle(raw);
            if (docTitle) label = docTitle;
          } catch {
          }
        }
        if (!label) label = dir.name;
        items.push({
          path: relPath,
          kind: "archived",
          label,
          sublabel: dir.name,
          updatedAt
        });
      }
    }
  }
  return items.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "draft" ? -1 : 1;
    if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
    return a.path.localeCompare(b.path);
  });
}
function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}
async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}
var INDEX_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Career Compass</title>
  <link rel="stylesheet" href="/assets/app.css" />
  <style>
    html, body, #root { margin: 0; padding: 0; height: 100%; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/assets/app.js"></script>
</body>
</html>`;
async function createWebWorkbenchServer(options) {
  const workspaceRoot = resolve4(options.workspaceRoot);
  const host = options.host ?? "127.0.0.1";
  const assetsDir = options.assetsDir ?? defaultAssetsDir();
  const sseClients = /* @__PURE__ */ new Set();
  const watchedDirs = /* @__PURE__ */ new Map();
  let closed = false;
  let syncing = false;
  let syncPending = false;
  let debounceTimer = null;
  const broadcastChange = () => {
    if (closed) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (closed) return;
      const msg = `event: change
data: ${JSON.stringify({ ts: Date.now() })}

`;
      for (const client of sseClients) {
        try {
          client.write(msg);
        } catch {
          sseClients.delete(client);
        }
      }
    }, 120);
  };
  const attachWatcher = (dir, recursive, onEvent) => {
    if (watchedDirs.has(dir) || closed) return;
    try {
      const w = recursive ? watch(dir, { persistent: false, recursive: true }, (_event, filename) => {
        onEvent(filename ? String(filename) : void 0);
      }) : watch(dir, { persistent: false }, (_event, filename) => {
        onEvent(filename ? String(filename) : void 0);
      });
      w.on("error", () => {
        try {
          w.close();
        } catch {
        }
        watchedDirs.delete(dir);
      });
      watchedDirs.set(dir, w);
    } catch {
      if (recursive) {
        attachWatcher(dir, false, onEvent);
      }
    }
  };
  const syncWatchers = async () => {
    if (closed) return;
    if (syncing) {
      syncPending = true;
      return;
    }
    syncing = true;
    try {
      do {
        syncPending = false;
        if (closed) return;
        for (const [dir, w] of watchedDirs) {
          if (dir === workspaceRoot) continue;
          if (!await exists(dir)) {
            try {
              w.close();
            } catch {
            }
            watchedDirs.delete(dir);
          }
        }
        attachWatcher(workspaceRoot, false, (filename) => {
          if (!filename || filename === "career" || filename.startsWith("career/") || filename.startsWith("career\\")) {
            void syncWatchers();
            broadcastChange();
          }
        });
        const paths = careerPaths(workspaceRoot);
        const dirsToWatch = [
          { dir: paths.careerDir, recursive: true },
          { dir: paths.jobsDir, recursive: false },
          { dir: paths.dossiersDir, recursive: false },
          { dir: paths.resumesDir, recursive: false },
          { dir: paths.experiencesDir, recursive: false },
          { dir: paths.applicationsDir, recursive: false }
        ];
        if (await exists(paths.applicationsDir)) {
          try {
            const entries = await readdir2(paths.applicationsDir, { withFileTypes: true });
            for (const entry of entries) {
              if (entry.isDirectory() && !entry.name.startsWith(".tmp-")) {
                dirsToWatch.push({ dir: join6(paths.applicationsDir, entry.name), recursive: false });
              }
            }
          } catch {
          }
        }
        for (const { dir, recursive } of dirsToWatch) {
          if (!await exists(dir)) continue;
          attachWatcher(dir, recursive, () => {
            void syncWatchers();
            broadcastChange();
          });
        }
      } while (syncPending && !closed);
    } finally {
      syncing = false;
    }
  };
  await syncWatchers();
  const server = createServer(async (req, res) => {
    const urlObj = new URL(req.url ?? "/", `http://${host}`);
    const pathname = urlObj.pathname;
    try {
      if (req.method === "GET" && pathname === "/") {
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        });
        res.end(INDEX_HTML);
        return;
      }
      if (req.method === "GET" && pathname === "/assets/app.js") {
        const js = await readFile5(join6(assetsDir, "web-app.js"));
        res.writeHead(200, {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        });
        res.end(js);
        return;
      }
      if (req.method === "GET" && pathname === "/assets/app.css") {
        const css = await readFile5(join6(assetsDir, "client.css"));
        res.writeHead(200, {
          "Content-Type": "text/css; charset=utf-8",
          "Cache-Control": "no-store"
        });
        res.end(css);
        return;
      }
      if (req.method === "GET" && pathname === "/api/workspace") {
        const resumeItems = await listWorkspaceResumeItems(workspaceRoot);
        const resumes = resumeItems.map((item) => item.path);
        sendJson(res, 200, { workspaceRoot, resumes, resumeItems });
        return;
      }
      if (req.method === "GET" && pathname === "/api/file") {
        const relPath = urlObj.searchParams.get("path") ?? "";
        if (!relPath) {
          sendJson(res, 400, { error: "Missing path parameter" });
          return;
        }
        let absPath;
        try {
          absPath = resolveWithinWorkspace(workspaceRoot, relPath);
        } catch (err) {
          sendJson(res, 403, { error: err instanceof Error ? err.message : "Forbidden path" });
          return;
        }
        if (!await exists(absPath)) {
          sendJson(res, 404, { error: "Not found" });
          return;
        }
        const bytes = await readFile5(absPath);
        res.writeHead(200, {
          "Content-Type": "application/octet-stream",
          "Cache-Control": "no-store"
        });
        res.end(bytes);
        return;
      }
      if (req.method === "GET" && pathname === "/api/applications") {
        const jobKey = urlObj.searchParams.get("job_key") ?? "";
        if (!jobKey) {
          sendJson(res, 400, { error: "Missing job_key parameter" });
          return;
        }
        const applications = await listJobApplications(workspaceRoot, jobKey);
        sendJson(res, 200, { applications });
        return;
      }
      if (req.method === "POST" && pathname === "/api/command") {
        const body = await readJsonBody(req);
        const rawCommand = typeof body.command === "string" ? body.command : "";
        const cleaned = rawCommand.replace(/^\/career\s+/, "");
        const result = await executeCareerCommand(workspaceRoot, cleaned);
        void syncWatchers();
        broadcastChange();
        sendJson(res, result.kind === "success" ? 200 : 400, result);
        return;
      }
      if (req.method === "GET" && pathname === "/api/events") {
        res.writeHead(200, {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache",
          Connection: "keep-alive"
        });
        res.write(": connected\n\n");
        sseClients.add(res);
        const heartbeat = setInterval(() => {
          try {
            res.write(": ping\n\n");
          } catch {
            clearInterval(heartbeat);
            sseClients.delete(res);
          }
        }, 25e3);
        req.on("close", () => {
          clearInterval(heartbeat);
          sseClients.delete(res);
        });
        return;
      }
      sendJson(res, 404, { error: "Not found" });
    } catch (error) {
      sendJson(res, 500, { error: error instanceof Error ? error.message : String(error) });
    }
  });
  await new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(options.port ?? 0, host, () => resolveListen());
  });
  const addr = server.address();
  const actualPort = typeof addr === "object" && addr ? addr.port : options.port ?? 0;
  const url = `http://${host}:${actualPort}`;
  return {
    server,
    port: actualPort,
    url,
    async close() {
      closed = true;
      if (debounceTimer) clearTimeout(debounceTimer);
      for (const w of watchedDirs.values()) {
        try {
          w.close();
        } catch {
        }
      }
      watchedDirs.clear();
      for (const client of sseClients) {
        try {
          client.end();
        } catch {
        }
      }
      sseClients.clear();
      await new Promise((resolveClose) => server.close(() => resolveClose()));
    }
  };
}

// src/cli/index.ts
function readPackageVersion() {
  try {
    const here = dirname6(fileURLToPath2(import.meta.url));
    const pkgPath = here.endsWith("/lib") || here.endsWith("\\lib") ? resolve5(here, "..", "package.json") : resolve5(here, "..", "..", "package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
    if (pkg.version) return pkg.version;
  } catch {
  }
  return "0.0.0";
}
var VERSION = readPackageVersion();
function getFlagValue(args, flag) {
  const idx = args.indexOf(flag);
  if (idx >= 0 && idx + 1 < args.length) {
    return args[idx + 1];
  }
  const prefix = `${flag}=`;
  const eq = args.find((a) => a.startsWith(prefix));
  return eq ? eq.slice(prefix.length) : void 0;
}
function hasFlag(args, flag) {
  return args.includes(flag);
}
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf8");
}
function printHelp() {
  const toolNames = CORE_TOOL_SPECS.map((s) => s.name).join(", ");
  process.stdout.write(
    [
      `career-compass v${VERSION}`,
      "",
      "Usage:",
      "  career-compass exec <tool_name> [--workspace <dir>] [--json <json> | --stdin]",
      "  career-compass inspect-layout <resume_path> [--workspace <dir>] [--preset balanced|compact|airy] [--screenshot <out.png>]",
      "  career-compass setup [--agent <antigravity|cursor|claude|codex|all>] [--workspace <dir>] [--dry-run]",
      "  career-compass mcp [--workspace <dir>]",
      "  career-compass ui [--workspace <dir>] [--port <port>]",
      "  career-compass --version",
      "  career-compass --help",
      "",
      "Commands:",
      `  exec            Execute a core tool directly without MCP (${toolNames}).`,
      "  inspect-layout  Measure real A4 pagination, overflow, and orphan bullets in headless Chrome.",
      "  setup           Auto-configure MCP for Antigravity / Cursor, or print one-line commands for Claude Code / Codex.",
      "  mcp             Start stdio MCP server exposing the 4 career_* tools.",
      "  ui              Start local browser workbench (Jobs Board + Resume Preview + Evidence + Print PDF).",
      ""
    ].join("\n")
  );
}
async function upsertJsonMcpConfig(configPath, entry, dryRun) {
  let root = {};
  try {
    const raw = await readFile6(configPath, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      root = parsed;
    }
  } catch (err) {
    const code = err.code;
    if (code !== "ENOENT") {
      throw new Error(`Failed to parse existing config ${configPath}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  const prevServers = root.mcpServers && typeof root.mcpServers === "object" && !Array.isArray(root.mcpServers) ? root.mcpServers : {};
  const next = {
    ...root,
    mcpServers: {
      ...prevServers,
      "career-compass": entry
    }
  };
  if (dryRun) {
    return { path: configPath, status: "dry-run" };
  }
  await mkdir4(dirname6(configPath), { recursive: true });
  await writeFile4(configPath, `${JSON.stringify(next, null, 2)}
`, "utf8");
  return { path: configPath, status: "updated" };
}
async function handleExec(args, workspaceRoot) {
  const toolName = args[1];
  if (!toolName || toolName.startsWith("-")) {
    const available = CORE_TOOL_SPECS.map((s) => s.name).join(", ");
    process.stderr.write(`Missing <tool_name>. Available tools: ${available}
`);
    process.exit(1);
  }
  const spec = CORE_TOOL_SPECS.find((s) => s.name === toolName);
  if (!spec) {
    const available = CORE_TOOL_SPECS.map((s) => s.name).join(", ");
    process.stderr.write(`Unknown tool: ${toolName}. Available tools: ${available}
`);
    process.exit(1);
  }
  const jsonFlag = getFlagValue(args, "--json");
  const useStdin = hasFlag(args, "--stdin");
  let rawJson = "{}";
  if (jsonFlag !== void 0) {
    rawJson = jsonFlag;
  } else if (useStdin) {
    rawJson = (await readStdin()).trim() || "{}";
  } else if (!process.stdin.isTTY) {
    const piped = (await readStdin()).trim();
    if (piped) rawJson = piped;
  }
  let parsedArgs;
  try {
    parsedArgs = JSON.parse(rawJson);
  } catch (err) {
    process.stderr.write(`Invalid JSON arguments: ${err instanceof Error ? err.message : String(err)}
`);
    process.exit(1);
  }
  if (!parsedArgs || typeof parsedArgs !== "object" || Array.isArray(parsedArgs)) {
    process.stderr.write("Tool arguments must be a JSON object.\n");
    process.exit(1);
  }
  const result = await spec.execute(workspaceRoot, parsedArgs);
  process.stdout.write(`${JSON.stringify(result, null, 2)}
`);
}
async function handleSetup(args, workspaceRoot) {
  const agent = (getFlagValue(args, "--agent") ?? "all").toLowerCase();
  const dryRun = hasFlag(args, "--dry-run");
  const validAgents = /* @__PURE__ */ new Set(["antigravity", "cursor", "claude", "codex", "all"]);
  if (!validAgents.has(agent)) {
    process.stderr.write(`Invalid --agent value: ${agent}. Expected: antigravity, cursor, claude, codex, all
`);
    process.exit(1);
  }
  const home = homedir();
  const cliPath = resolve5(fileURLToPath2(import.meta.url));
  const serverEntry = {
    command: process.execPath,
    args: [cliPath, "mcp", "--workspace", workspaceRoot]
  };
  const jsonTargets = [];
  if (agent === "antigravity" || agent === "all") {
    jsonTargets.push({ name: "Antigravity", configPath: join7(home, ".gemini", "antigravity", "mcp_config.json") });
  }
  if (agent === "cursor" || agent === "all") {
    jsonTargets.push({ name: "Cursor", configPath: join7(home, ".cursor", "mcp.json") });
  }
  const lines = [];
  for (const target of jsonTargets) {
    const res = await upsertJsonMcpConfig(target.configPath, serverEntry, dryRun);
    lines.push(`[${res.status}] ${target.name}: ${res.path}`);
  }
  if (agent === "claude" || agent === "all") {
    lines.push(`[cmd] Claude Code: claude mcp add career-compass -- "${process.execPath}" "${cliPath}" mcp --workspace "${workspaceRoot}"`);
  }
  if (agent === "codex" || agent === "all") {
    lines.push(`[cmd] Codex:       codex mcp add career-compass -- "${process.execPath}" "${cliPath}" mcp --workspace "${workspaceRoot}"`);
  }
  if (agent === "all") {
    lines.push("[tip] Install Skill for 70+ agents: npx skills add Starfie1d1272/career-compass");
  }
  process.stdout.write(`${lines.join("\n")}
`);
}
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  if (!command || command === "--help" || command === "-h") {
    printHelp();
    return;
  }
  if (command === "--version" || command === "-v") {
    process.stdout.write(`${VERSION}
`);
    return;
  }
  const workspaceRoot = resolve5(getFlagValue(args, "--workspace") ?? process.cwd());
  if (command === "exec") {
    await handleExec(args, workspaceRoot);
    return;
  }
  if (command === "inspect-layout") {
    const resumePath = args[1];
    if (!resumePath || resumePath.startsWith("-")) {
      process.stderr.write("Missing <resume_path>. Usage: career-compass inspect-layout <resume_path> [--workspace <dir>] [--preset balanced|compact|airy] [--screenshot <out.png>]\n");
      process.exit(1);
    }
    const presetRaw = (getFlagValue(args, "--preset") ?? "balanced").toLowerCase();
    if (presetRaw !== "balanced" && presetRaw !== "compact" && presetRaw !== "airy") {
      process.stderr.write(`Invalid --preset value: ${presetRaw}. Expected: balanced, compact, airy
`);
      process.exit(1);
    }
    const screenshotPath = getFlagValue(args, "--screenshot");
    const result = await inspectResumeLayout({
      resumePath,
      workspaceRoot,
      preset: presetRaw,
      screenshotPath
    });
    process.stdout.write(`${JSON.stringify(result, null, 2)}
`);
    if (!result.ok) process.exit(1);
    return;
  }
  if (command === "setup") {
    await handleSetup(args, workspaceRoot);
    return;
  }
  if (command === "mcp") {
    startMcpServer(workspaceRoot);
    return;
  }
  if (command === "ui") {
    const portRaw = getFlagValue(args, "--port");
    const port = portRaw ? Number(portRaw) : 4317;
    if (!Number.isInteger(port) || port < 0 || port > 65535) {
      process.stderr.write(`Invalid --port value: ${portRaw}
`);
      process.exit(1);
    }
    const handle = await createWebWorkbenchServer({ workspaceRoot, port });
    process.stdout.write(`Career Compass UI running at ${handle.url}
Workspace: ${workspaceRoot}
`);
    const shutdown = () => {
      void handle.close().then(() => process.exit(0));
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
    return;
  }
  process.stderr.write(`Unknown command: ${command}
`);
  printHelp();
  process.exit(1);
}
main().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}
`);
  process.exit(1);
});
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=cli.js.map
