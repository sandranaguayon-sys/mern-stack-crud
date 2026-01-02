import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

export function withRouter(Component) {
  return function Wrapper(props) {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Pasamos params, navigate y location como props extra
    return (
      <Component
        {...props}
        params={params}
        navigate={navigate}
        location={location}
      />
    );
  };
}
