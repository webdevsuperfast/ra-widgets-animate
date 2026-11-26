const { addFilter } = wp.hooks;
const { createHigherOrderComponent } = wp.compose;
const { InspectorControls } = wp.blockEditor;
const { PanelBody, SelectControl, TextControl, ToggleControl } = wp.components;
const __ = (str) => wp.i18n.__(str, "ra-widgets-animate");
const blockData = window.rawaBlockData || {
  animations: {},
  easing: {},
  animationMap: {}
};
function normalizeUsalNumber(value, min, max) {
  if (value === "" || value === null || typeof value === "undefined") {
    return null;
  }
  if (String(value).trim() === "") {
    return null;
  }
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : null;
}
function buildUsalAttributes(attrs) {
  const parts = [];
  const hasAnimation = Object.prototype.hasOwnProperty.call(blockData.animations, attrs.rawaAnimationType);
  if (hasAnimation && attrs.rawaAnimationType) {
    const mapped = blockData.animationMap[attrs.rawaAnimationType] || attrs.rawaAnimationType;
    parts.push(mapped);
  }
  const duration = normalizeUsalNumber(attrs.rawaAnimationDuration, 0, Number.MAX_SAFE_INTEGER);
  const delay = normalizeUsalNumber(attrs.rawaAnimationDelay, 0, Number.MAX_SAFE_INTEGER);
  const threshold = normalizeUsalNumber(attrs.rawaAnimationOffset, 0, 100);
  if (duration !== null && duration !== 0) {
    parts.push("duration-" + duration);
  }
  if (delay !== null && delay !== 0) {
    parts.push("delay-" + delay);
  }
  if (attrs.rawaAnimationEasing && Object.prototype.hasOwnProperty.call(blockData.easing, attrs.rawaAnimationEasing)) {
    parts.push("easing-[" + attrs.rawaAnimationEasing + "]");
  }
  if (threshold !== null) {
    parts.push("threshold-" + threshold);
  }
  if (attrs.rawaAnimationOnce) {
    parts.push("once");
  }
  return parts;
}
addFilter(
  "blocks.registerBlockType",
  "rawa/add-animation-attributes",
  (settings) => {
    return {
      ...settings,
      attributes: {
        ...settings.attributes,
        rawaAnimationType: {
          type: "string",
          default: ""
        },
        rawaAnimationEasing: {
          type: "string",
          default: ""
        },
        rawaAnimationOffset: {
          type: "string",
          default: ""
        },
        rawaAnimationDuration: {
          type: "string",
          default: ""
        },
        rawaAnimationDelay: {
          type: "string",
          default: ""
        },
        rawaAnimationOnce: {
          type: "boolean",
          default: false
        }
      }
    };
  }
);
const withAnimationControls = createHigherOrderComponent(
  (BlockEdit) => {
    return (props) => {
      const { attributes, setAttributes } = props;
      const {
        rawaAnimationType,
        rawaAnimationEasing,
        rawaAnimationOffset,
        rawaAnimationDuration,
        rawaAnimationDelay,
        rawaAnimationOnce
      } = attributes;
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(BlockEdit, { ...props }), /* @__PURE__ */ React.createElement(InspectorControls, null, /* @__PURE__ */ React.createElement(PanelBody, { title: __("Animation"), initialOpen: false }, /* @__PURE__ */ React.createElement(
        SelectControl,
        {
          label: __("Animation Type"),
          value: rawaAnimationType,
          options: Object.entries(blockData.animations).map(
            ([value, label]) => ({ value, label })
          ),
          onChange: (value) => setAttributes({ rawaAnimationType: value })
        }
      ), rawaAnimationType && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
        SelectControl,
        {
          label: __("Easing"),
          value: rawaAnimationEasing,
          options: Object.entries(blockData.easing).map(
            ([value, label]) => ({ value, label })
          ),
          onChange: (value) => setAttributes({ rawaAnimationEasing: value })
        }
      ), /* @__PURE__ */ React.createElement(
        TextControl,
        {
          label: __("Threshold"),
          value: rawaAnimationOffset,
          onChange: (value) => setAttributes({ rawaAnimationOffset: value }),
          type: "number",
          min: 0,
          max: 100,
          step: 1,
          help: __("Percentage of element visible to trigger (0-100)")
        }
      ), /* @__PURE__ */ React.createElement(
        TextControl,
        {
          label: __("Duration"),
          value: rawaAnimationDuration,
          onChange: (value) => setAttributes({ rawaAnimationDuration: value }),
          type: "number",
          min: 0,
          step: 100,
          help: __("Animation duration in ms")
        }
      ), /* @__PURE__ */ React.createElement(
        TextControl,
        {
          label: __("Delay"),
          value: rawaAnimationDelay,
          onChange: (value) => setAttributes({ rawaAnimationDelay: value }),
          type: "number",
          min: 0,
          step: 100,
          help: __("Animation delay in ms")
        }
      ), /* @__PURE__ */ React.createElement(
        ToggleControl,
        {
          label: __("Animate Once"),
          checked: rawaAnimationOnce,
          onChange: (value) => setAttributes({ rawaAnimationOnce: value }),
          help: __("Only animate once per page load")
        }
      )))));
    };
  },
  "withAnimationControls"
);
addFilter(
  "editor.BlockEdit",
  "rawa/with-animation-controls",
  withAnimationControls
);
addFilter(
  "blocks.getSaveContent.extraProps",
  "rawa/add-animation-extra-props",
  (props, blockType, attributes) => {
    if (!attributes.rawaAnimationType) {
      return props;
    }
    const parts = buildUsalAttributes(attributes);
    if (parts.length > 0) {
      return {
        ...props,
        "data-usal": parts.join(" ")
      };
    }
    return props;
  }
);
const withAnimationWrapper = createHigherOrderComponent(
  (BlockListBlock) => {
    return (props) => {
      const { attributes } = props;
      if (!attributes.rawaAnimationType) {
        return /* @__PURE__ */ React.createElement(BlockListBlock, { ...props });
      }
      const parts = buildUsalAttributes(attributes);
      if (parts.length === 0) {
        return /* @__PURE__ */ React.createElement(BlockListBlock, { ...props });
      }
      const newProps = {
        ...props,
        wrapperProps: {
          ...props.wrapperProps,
          "data-usal": parts.join(" ")
        }
      };
      return /* @__PURE__ */ React.createElement(BlockListBlock, { ...newProps });
    };
  },
  "withAnimationWrapper"
);
addFilter(
  "editor.BlockListBlock",
  "rawa/with-animation-wrapper",
  withAnimationWrapper
);
