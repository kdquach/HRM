import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Department } from '../../types';

interface DepartmentState {
  departments: Department[];
  loading: boolean;
  error: string | null;
  selectedDepartment: Department | null;
}

const initialState: DepartmentState = {
  departments: [],
  loading: false,
  error: null,
  selectedDepartment: null,
};

const departmentSlice = createSlice({
  name: 'departments',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setDepartments: (state, action: PayloadAction<Department[]>) => {
      state.departments = action.payload;
    },
    addDepartment: (state, action: PayloadAction<Department>) => {
      state.departments.push(action.payload);
    },
    updateDepartment: (state, action: PayloadAction<Department>) => {
      const index = state.departments.findIndex(dept => dept.id === action.payload.id);
      if (index !== -1) {
        state.departments[index] = action.payload;
      }
    },
    deleteDepartment: (state, action: PayloadAction<string>) => {
      state.departments = state.departments.filter(dept => dept.id !== action.payload);
    },
    setSelectedDepartment: (state, action: PayloadAction<Department | null>) => {
      state.selectedDepartment = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setLoading,
  setDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
  setSelectedDepartment,
  setError,
} = departmentSlice.actions;

export default departmentSlice.reducer;