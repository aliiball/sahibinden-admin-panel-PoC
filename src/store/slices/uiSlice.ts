import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UiState {
  sidebarRailExpanded: boolean;
  sidebarPanelOpen: boolean;
  activeModule: string | null;
  mobileDrawerOpen: boolean;
  bottomTabHidden: boolean;
  globalLoading: boolean;
}

const initialState: UiState = {
  sidebarRailExpanded: true,
  sidebarPanelOpen: true,
  activeModule: null,
  mobileDrawerOpen: false,
  bottomTabHidden: false,
  globalLoading: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebarPanel(state) {
      state.sidebarPanelOpen = !state.sidebarPanelOpen;
    },
    setSidebarPanelOpen(state, action: PayloadAction<boolean>) {
      state.sidebarPanelOpen = action.payload;
    },
    setActiveModule(state, action: PayloadAction<string | null>) {
      state.activeModule = action.payload;
      if (action.payload) state.sidebarPanelOpen = true;
    },
    setMobileDrawerOpen(state, action: PayloadAction<boolean>) {
      state.mobileDrawerOpen = action.payload;
    },
    setBottomTabHidden(state, action: PayloadAction<boolean>) {
      state.bottomTabHidden = action.payload;
    },
    setGlobalLoading(state, action: PayloadAction<boolean>) {
      state.globalLoading = action.payload;
    },
  },
});

export const {
  toggleSidebarPanel,
  setSidebarPanelOpen,
  setActiveModule,
  setMobileDrawerOpen,
  setBottomTabHidden,
  setGlobalLoading,
} = uiSlice.actions;

export default uiSlice.reducer;
