import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Boundary caught", error, info);
  }
  render() {
    if (this.state.hasError) return (
      <div className="error">
        <h3>Something went wrong</h3>
        <p>{this.state.error?.message || "Unknown error"}</p>
      </div>
    );
    return this.props.children;
  }
}
