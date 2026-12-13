// Remotion 4.0.549 references an unqualified global `Timer` type in its generated
// delay-render declarations (`timeout: number | Timer`). Defining it as the exact
// standard `setTimeout` return type satisfies Remotion's declaration without `any`
// or `skipLibCheck`.
type Timer = ReturnType<typeof setTimeout>;
