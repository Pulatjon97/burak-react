import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'; // Brings a module or named value into this file so the code can use it.
import type { RootState, AppDispatch } from './store'; // Brings a module or named value into this file so the code can use it.

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>(); // Defines the use app dispatch hook for reusable React behavior.
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector; // Defines the use app selector hook for reusable React behavior.
