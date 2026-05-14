import React from "react";
import "./CounterLegacy.css";

type CounterLegacyProps = {
  defaultValue: number;
  count: number;
};

type CounterLegacyState = {
  count: number;
}

class CounterLegacy extends React.Component<CounterLegacyProps, CounterLegacyState> {
  constructor(props: CounterLegacyProps) {
    super(props);
    this.state = { count: props.defaultValue };
  }

  decrement = () => this.setState((s) => ({ count: s.count - 1 }));

  increment = () => this.setState((s) => ({ count: s.count + 1 }));

  render() {
    return React.createElement(
      "div",
      { className: "counter-legacy" },
      React.createElement("h3", null, `Current counter value: ${this.state.count}`),
      React.createElement(
        "div",
        { className: "counter-legacy__controls" },
        React.createElement("button", { className: "counter-legacy__btn", onClick: this.decrement }, "-1"),
        React.createElement("button", { className: "counter-legacy__btn", onClick: this.increment }, "+1"),
      ),
    );
  }
}

export default CounterLegacy;
