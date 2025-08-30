import React, { createContext, useReducer, useContext } from "react";

type State = { sidebarOpen: boolean; modal?: { name: string; payload?: any } | null };
type Action = 
  | { type: "TOGGLE_SIDEBAR" } 
  | { type: "OPEN_MODAL"; payload: { name: string; payload?: any } }
  | { type: "CLOSE_MODAL" };

const initialState: State = { sidebarOpen: false, modal: null };

function reducer(state: State, action: Action): State {
  switch(action.type) {
    case "TOGGLE_SIDEBAR": return { ...state, sidebarOpen: !state.sidebarOpen };
    case "OPEN_MODAL": return { ...state, modal: action.payload };
    case "CLOSE_MODAL": return { ...state, modal: null };
    default: return state;
  }
}

const UIContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);

export const UIProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <UIContext.Provider value={{ state, dispatch }}>{children}</UIContext.Provider>;
};

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside UIProvider");
  return ctx;
};