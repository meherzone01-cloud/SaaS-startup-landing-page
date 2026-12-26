import { createContext, useContext, useEffect, useRef, useState } from "react";

const RouterContext = createContext({ route: "/", navigate: () => {} });

const normalizePath = (path) => {
  if (!path) {
    return "/";
  }

  const clean = path.split("?")[0].split("#")[0];
  if (clean === "" || clean === "/") {
    return "/";
  }

  return clean.endsWith("/") ? clean.slice(0, -1) : clean;
};

const splitTarget = (to) => {
  const [beforeHash, hash = ""] = (to || "/").split("#");
  return { path: normalizePath(beforeHash), hash };
};

const scrollToAnchor = (anchor) => {
  const element = document.getElementById(anchor);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

export const Router = ({ children }) => {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const pendingAnchor = useRef(window.location.hash.replace("#", "") || null);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      const hash = window.location.hash.replace("#", "");
      pendingAnchor.current = hash || null;
      setRoute(nextPath);
      if (hash) {
        window.setTimeout(() => scrollToAnchor(hash), 80);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!pendingAnchor.current) {
      return undefined;
    }

    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    const timer = window.setTimeout(() => scrollToAnchor(anchor), 60);
    return () => window.clearTimeout(timer);
  }, [route]);

  const navigate = (to) => {
    const { path, hash } = splitTarget(to);

    if (path === route) {
      if (hash) {
        window.history.pushState({}, "", `${path}#${hash}`);
        scrollToAnchor(hash);
      }
      return;
    }

    window.history.pushState({}, "", `${path}${hash ? `#${hash}` : ""}`);
    pendingAnchor.current = hash || null;
    setRoute(path);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <RouterContext.Provider value={{ route, navigate }}>{children}</RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

export const RouteLink = ({ to, onClick, ...props }) => {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
    }

    if (event.defaultPrevented) {
      return;
    }

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === "_blank"
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  return <a href={to} onClick={handleClick} {...props} />;
};
