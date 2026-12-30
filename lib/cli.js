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
          null != ioInfo && (ioInfo.start = ioInfo.end = performance.now(), ioInfo.value = new Promise(function(resolve7, reject) {
            resolveDebugValue = resolve7;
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
      function recursivelyFlushAsyncActWork(returnValue, resolve7, reject) {
        var queue = ReactSharedInternals.actQueue;
        if (null !== queue)
          if (0 !== queue.length)
            try {
              flushActQueue(queue);
              enqueueTask(function() {
                return recursivelyFlushAsyncActWork(returnValue, resolve7, reject);
              });
              return;
            } catch (error) {
              ReactSharedInternals.thrownErrors.push(error);
            }
          else ReactSharedInternals.actQueue = null;
        0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve7(returnValue);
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
            then: function(resolve7, reject) {
              didAwaitActCall = true;
              thenable.then(
                function(returnValue) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  if (0 === prevActScopeDepth) {
                    try {
                      flushActQueue(queue), enqueueTask(function() {
                        return recursivelyFlushAsyncActWork(
                          returnValue,
                          resolve7,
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
                  } else resolve7(returnValue);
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
          then: function(resolve7, reject) {
            didAwaitActCall = true;
            0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
              return recursivelyFlushAsyncActWork(
                returnValue$jscomp$0,
                resolve7,
                reject
              );
            })) : resolve7(returnValue$jscomp$0);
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
import { mkdir as mkdir4, readFile as readFile6, writeFile as writeFile4 } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname as dirname7, join as join7, resolve as resolve6 } from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";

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

// src/resume/print-cjk-font.generated.ts
var CJK_PRINT_FONT_FAMILY = "Compass CJK Print";
var CJK_PRINT_FONT_UNICODE_RANGE = "U+2E80-2E99,U+2E9B-2EF3,U+2F00-2FD5,U+34C1,U+353E,U+4E00,U+4E28,U+4E2C,U+4E36,U+4E3F,U+4E59-4E5B,U+4E80,U+4E85,U+4E8C,U+4EA0,U+4EBA-4EBB,U+513F-5140,U+5165,U+516B,U+5182,U+5196-5197,U+51AB,U+51E0,U+51F5,U+5200,U+5202,U+529B,U+52F9,U+5315,U+531A,U+5338,U+5341,U+535C,U+5364,U+5369,U+5382,U+53B6,U+53C8,U+53E3,U+56D7,U+571F,U+58EB,U+5902,U+590A,U+5915,U+5927,U+5973,U+5B50,U+5B80,U+5BF8,U+5C0F,U+5C22-5C23,U+5C38,U+5C6E,U+5C71,U+5DDB,U+5DE5,U+5DF1,U+5DF3,U+5DFE,U+5E72,U+5E7A,U+5E7F,U+5EF4,U+5EFE,U+5F0B,U+5F13,U+5F50-5F51,U+5F61,U+5F73,U+5FC3-5FC4,U+6208,U+6236-6237,U+624B-624C,U+652F,U+6534-6535,U+6587,U+6589,U+6597,U+65A4,U+65B9,U+65E0-65E1,U+65E5,U+66F0,U+6708,U+6728,U+6B20,U+6B62,U+6B6F,U+6B79-6B7A,U+6BB3,U+6BCB,U+6BCD,U+6BD4,U+6BDB,U+6C0F,U+6C11,U+6C14,U+6C34-6C35,U+6C3A,U+706B-706C,U+722A-722B,U+7236,U+723B,U+723F,U+7247,U+7259,U+725B,U+72AC-72AD,U+7384,U+7389,U+738B,U+74DC,U+74E6,U+7518,U+751F,U+7528,U+7530,U+758B,U+7592,U+7676,U+767D,U+76AE,U+76BF,U+76EE,U+77DB,U+77E2,U+77F3,U+793A-793B,U+79B8,U+79BE,U+7A74,U+7ACB,U+7ADC,U+7AF9,U+7C73,U+7CF8-7CF9,U+7E9F,U+7F36,U+7F51-7F53,U+7F8A,U+7FBD,U+8001-8002,U+800C,U+8012,U+8033,U+807F-8080,U+8089,U+81E3,U+81EA,U+81F3,U+81FC,U+820C,U+821B,U+821F,U+826E,U+8272,U+8278-8279,U+864D-864E,U+866B,U+8840,U+884C,U+8863-8864,U+897E-8980,U+898B,U+89C1,U+89D2,U+8A00,U+8BA0,U+8C37,U+8C46,U+8C55,U+8C78,U+8C9D,U+8D1D,U+8D64,U+8D70,U+8DB3,U+8EAB,U+8ECA,U+8F66,U+8F9B,U+8FB0,U+8FB5-8FB6,U+9091,U+9149,U+91C6,U+91CC,U+91D1,U+9485,U+9577-9578,U+957F-9580,U+95E8,U+961C-961D,U+96B6,U+96B9,U+96E8,U+9751-9752,U+975E,U+9762,U+9769,U+97CB,U+97E6,U+97ED,U+97F3,U+9801,U+9875,U+98A8,U+98CE,U+98DB,U+98DE-98E0,U+9963,U+9996,U+9999,U+99AC,U+9A6C,U+9AA8,U+9AD8,U+9ADF,U+9B25,U+9B2F,U+9B32,U+9B3C,U+9B5A,U+9C7C,U+9CE5,U+9E1F,U+9E75,U+9E7F,U+9EA5-9EA6,U+9EBB,U+9EC3-9EC4,U+9ECD,U+9ED1,U+9EF9,U+9EFD-9EFE,U+9F0E,U+9F13,U+9F20,U+9F3B,U+9F4A,U+9F50,U+9F52,U+9F7F,U+9F8D,U+9F99,U+9F9C,U+9F9F-9FA0,U+F902,U+F907-F908,U+F90A,U+F934,U+F940,U+F971,U+F981,U+F98A,U+F9C4,U+F9E9,U+F9F7,U+FA08,U+FA0A,U+FA0C,U+FA1E,U+FA3C,U+FA49,U+FA5D-FA5E,U+FA66,U+FA95,U+FACE,U+20628,U+248E9,U+25AD7,U+26951,U+278B2,U+27FB7,U+28E0F,U+2967F,U+29810,U+2D544,U+2F817,U+2F81D,U+2F875,U+2F878,U+2F890,U+2F929,U+2F9C4,U+2F9D2,U+2FA15,U+2FA17-2FA18,U+2FA1C";
var CJK_PRINT_FONT_WOFF2_BASE64 = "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";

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
  const body = `<main class="paper">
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
  </main>`;
  const hasCjk = new RegExp("\\p{Script=Han}", "u").test(body);
  const fontFamily = hasCjk ? `'${CJK_PRINT_FONT_FAMILY}', ${model.fontFamily}` : model.fontFamily;
  return `<!doctype html>
<html lang="${escapeHtml(model.lang)}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    ${hasCjk ? `@font-face {
      font-family: '${CJK_PRINT_FONT_FAMILY}';
      font-weight: 400 750;
      src: url(data:font/woff2;base64,${CJK_PRINT_FONT_WOFF2_BASE64}) format('woff2');
      unicode-range: ${CJK_PRINT_FONT_UNICODE_RANGE};
    }` : ""}
    @page { size: A4 portrait; margin: ${pageMarginMm}mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${template.colors.body};
      font-family: ${fontFamily};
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
  ${body}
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

// src/core/version.ts
import { readFileSync } from "node:fs";
import { dirname as dirname4, resolve as resolve3 } from "node:path";
import { fileURLToPath } from "node:url";
function readPackageVersion() {
  try {
    const here = dirname4(fileURLToPath(import.meta.url));
    const pkgPath = here.endsWith("/lib") || here.endsWith("\\lib") ? resolve3(here, "..", "package.json") : resolve3(here, "..", "..", "package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
    if (pkg.version) return pkg.version;
  } catch {
  }
  return "0.0.0";
}
var VERSION = readPackageVersion();

// src/mcp/server.ts
import { createInterface } from "node:readline";
var MCP_PROTOCOL_VERSION = "2024-11-05";
var MCP_SERVER_INFO = {
  name: "career-compass",
  version: VERSION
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
import { dirname as dirname5, isAbsolute as isAbsolute2, join as join5, resolve as resolve4 } from "node:path";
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
  if (orphanCount > 0) {
    return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF0C\u6709 ${orphanCount} \u6761\u5B64\u884C bullet\uFF0C\u5EFA\u8BAE\u5FAE\u8C03\u63AA\u8F9E\u6536\u9F50\u672B\u884C\u540E\u518D\u4EA4\u4ED8`;
  }
  return `\u5355\u9875\u5360\u6EE1 ${pct}%\uFF0C\u65E0\u6EA2\u51FA\u548C\u5B64\u884C\uFF0C\u6392\u7248\u53EF\u4EA4\u4ED8`;
}
async function inspectResumeLayout(options) {
  const workspaceRoot = resolve4(options.workspaceRoot ?? process.cwd());
  const preset = options.preset ?? "balanced";
  const absResumePath = isAbsolute2(options.resumePath) ? options.resumePath : resolve4(workspaceRoot, options.resumePath);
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
      resolvedScreenshotPath = isAbsolute2(options.screenshotPath) ? options.screenshotPath : resolve4(workspaceRoot, options.screenshotPath);
      await mkdir3(dirname5(resolvedScreenshotPath), { recursive: true });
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
import { dirname as dirname6, join as join6, resolve as resolve5 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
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
    const here = dirname6(fileURLToPath2(import.meta.url));
    if (here.endsWith("/lib") || here.endsWith("\\lib")) {
      return here;
    }
    return resolve5(here, "..", "..", "lib");
  }
  return resolve5(process.cwd(), "lib");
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
  const workspaceRoot = resolve5(options.workspaceRoot);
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
  await mkdir4(dirname7(configPath), { recursive: true });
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
  const cliPath = resolve6(fileURLToPath3(import.meta.url));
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
  const workspaceRoot = resolve6(getFlagValue(args, "--workspace") ?? process.cwd());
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
