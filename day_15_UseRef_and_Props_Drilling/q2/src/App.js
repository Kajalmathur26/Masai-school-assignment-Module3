import React from "react";

// Component6: Receives e
function Component6({ e }) {
  return <h4>This is prop e: {e}</h4>;
}

// Component5: Receives f, passes e forward
function Component5({ f, e }) {
  return (
    <div>
      <h4>This is prop f: {f}</h4>
      <Component6 e={e} />
    </div>
  );
}

// Component4: Receives c, d, passes f and e forward
function Component4({ c, d, f, e }) {
  return (
    <div>
      <h4>This is prop c: {c}</h4>
      <h4>This is prop d: {d}</h4>
      <Component5 f={f} e={e} />
    </div>
  );
}

// Component3: Receives a, b, passes c, d, f, e forward
function Component3({ a, b, c, d, f, e }) {
  return (
    <div>
      <h4>This is prop a: {a}</h4>
      <h4>This is prop b: {b}</h4>
      <Component4 c={c} d={d} f={f} e={e} />
    </div>
  );
}

// Component2: Does not use props, just passes all to Component3
function Component2(props) {
  return <Component3 {...props} />;
}

// Component1: Top-level component, holds all props
function Component1() {
  const propsData = {
    a: "Apple",
    b: "Banana",
    c: "Cat",
    d: "Dog",
    e: "Elephant",
    f: "Frog",
  };

  return <Component2 {...propsData} />;
}

// App Component
function App() {
  return (
    <div style={{ margin: "20px" }}>
      <h2>Props Drilling Example</h2>
      <Component1 />
    </div>
  );
}

export default App;
