import * as React from "react";
import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { TestPickerPage, LoginPage } from "./pages";
import { AuthProviderWrapper, useAuth } from "./authprovider";

import { TestPickerLayout, TweetComposerLayout } from "./layouts";
import CONFIG from "./config";

export default function App() {
  const [activeCharacterTriggerCount, setActiveCharacterTriggerCount] =
    React.useState(CONFIG.CHARACTER_COUNT_TRIGGERS.Fast);
  const [activeTriggerUX, setActiveTriggerUX] = React.useState(
    CONFIG.TRIGGER_UX.Accelerator
  );

  // events
  const onCharacterTriggerCountCallback = (newCount) => {
    setActiveCharacterTriggerCount(newCount);
  };

  const onTriggerUXCallback = (newUXSetting) => {
    setActiveTriggerUX(newUXSetting);
  };

  const location = useLocation();
  const nextPath = location.pathname;

  return (
    <AuthProviderWrapper>
      <AnimatePresence>
        <Routes location={location} key={nextPath}>
          <Route path="/test" element={<TestPickerLayout />}>
            <Route path="login" element={<LoginPage />} />
            <Route
              path="picker"
              element={
                <TestPickerPage
                  activeCharacterTriggerCount={activeCharacterTriggerCount}
                  onCharacterTriggerCountCallback={
                    onCharacterTriggerCountCallback
                  }
                  activeTriggerUX={activeTriggerUX}
                  onTriggerUXCallback={onTriggerUXCallback}
                />
              }
            />
          </Route>

          <Route
            path="/"
            element={
              <RequireAuth>
                <TweetComposerLayout
                  activeCharacterTriggerCount={activeCharacterTriggerCount}
                  activeTriggerUX={activeTriggerUX}
                />
              </RequireAuth>
            }
          >
            {/* Using path="*"" means "match anything", so this route
                acts like a catch-all for URLs that we don't have explicit
                routes for. */}
            <Route path="*" element={<NoMatch />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </AuthProviderWrapper>
  );
}

function NoMatch() {
  return (
    <div>
      <h2>Nothing to see here!</h2>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </div>
  );
}

function RequireAuth({ children }) {
  let auth = useAuth();
  let location = useLocation();

  if (
    !auth.isAuthenticated ||
    auth.isAuthenticated === undefined ||
    auth.isAuthenticated === null
  ) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to when they were redirected. This allows us to send them
    // along to that page after they login, which is a nicer user experience
    // than dropping them off on the home page.
    return <Navigate to="/test/login" state={{ from: location }} replace />;
  }

  return children;
}
