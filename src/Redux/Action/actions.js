import {
  ADD_TODO,
  FILTER_TODO,
  MARK_ALL_COMPLETED_TODO,
  MARK_COMPLETED_TODO,
  MARK_INCOMPLETE_TODO,
  REMOVE_TODO,
  SEARCH_TODO,
  TOGGLE_TODO,
} from "./actionTypes";

export const addTodo = (text) => {
  return {
    type: ADD_TODO,
    payload: { text },
  };
};

export const toggleTodo = (id) => {
  return {
    type: TOGGLE_TODO,
    payload: { id },
  };
};

export const removeTodo = (id) => {
  return {
    type: REMOVE_TODO,
    payload: { id },
  };
};

export const markCompleted = (id) => {
  return {
    type: MARK_COMPLETED_TODO,
    payload: { id },
  };
};

export const markInCompleted = (id) => {
  return {
    type: MARK_INCOMPLETE_TODO,
    payload: { id },
  };
};

export const filterTodo = (filter) => {
  return {
    type: FILTER_TODO,
    payload: { filter },
  };
};

export const updateSearchTodo = (search) => {
  return {
    type: SEARCH_TODO,
    payload: { search },
  };
};

export const markAllCompleted = () => {
  return {
    type: MARK_ALL_COMPLETED_TODO,
  };
};
