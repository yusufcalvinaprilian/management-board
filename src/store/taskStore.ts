import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Task, TaskStore, TaskColumn } from "../types";
import { dummyTasks } from "../data/dummyData";

const generateId = (): string => {
	return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getInitialColumns = (tasks: Task[]): TaskColumn[] => [
	{
		id: "todo",
		title: "To Do",
		tasks: tasks.filter((task) => task.status === "todo"),
	},
	{
		id: "in-progress",
		title: "In Progress",
		tasks: tasks.filter((task) => task.status === "in-progress"),
	},
	{
		id: "review",
		title: "Review",
		tasks: tasks.filter((task) => task.status === "review"),
	},
	{
		id: "done",
		title: "Done",
		tasks: tasks.filter((task) => task.status === "done"),
	},
];

export const useTaskStore = create<TaskStore>()(
	persist(
		(set, get) => ({
			tasks: dummyTasks,
			columns: getInitialColumns(dummyTasks),
			filters: {},

			addTask: (taskData) => {
				// Dapatkan order terakhir untuk kolom yang sama
				const existingTasksInColumn = get().tasks.filter((task) => task.status === taskData.status);
				const maxOrder = existingTasksInColumn.reduce((max, task) => Math.max(max, task.order || 0), -1);

				const newTask: Task = {
					...taskData,
					id: generateId(),
					createdAt: new Date().toISOString(),
					updatedAt: new Date().toISOString(),
					order: maxOrder + 1,
				};

				set((state) => {
					const updatedTasks = [...state.tasks, newTask];
					return {
						tasks: updatedTasks,
						columns: getInitialColumns(updatedTasks),
					};
				});
			},

			updateTask: (id, updates) => {
				set((state) => {
					const updatedTasks = state.tasks.map((task) => (task.id === id ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task));
					return {
						tasks: updatedTasks,
						columns: getInitialColumns(updatedTasks),
					};
				});
			},

			deleteTask: (id) => {
				set((state) => {
					const updatedTasks = state.tasks.filter((task) => task.id !== id);
					return {
						tasks: updatedTasks,
						columns: getInitialColumns(updatedTasks),
					};
				});
			},

			moveTask: (taskId, newStatus) => {
				set((state) => {
					const updatedTasks = state.tasks.map((task) => (task.id === taskId ? { ...task, status: newStatus, updatedAt: new Date().toISOString() } : task));
					return {
						tasks: updatedTasks,
						columns: getInitialColumns(updatedTasks),
					};
				});
			},

			reorderTask: (taskId: string, sourceIndex: number, destinationIndex: number, columnId: string) => {
				set((state) => {
					// Dapatkan semua tasks dalam kolom yang sama
					const columnTasks = state.tasks.filter((task) => task.status === columnId);

					// Reorder tasks dalam array
					const reorderedTasks = Array.from(columnTasks);
					const [removed] = reorderedTasks.splice(sourceIndex, 1);
					reorderedTasks.splice(destinationIndex, 0, removed);

					// Update tasks dengan urutan baru
					const updatedTasks = state.tasks.map((task) => {
						if (task.status === columnId) {
							const newIndex = reorderedTasks.findIndex((t) => t.id === task.id);
							return { ...task, order: newIndex, updatedAt: new Date().toISOString() };
						}
						return task;
					});

					return {
						tasks: updatedTasks,
						columns: getInitialColumns(updatedTasks),
					};
				});
			},

			setFilters: (newFilters) => {
				set((state) => ({
					filters: { ...state.filters, ...newFilters },
				}));
			},

			clearFilters: () => {
				set({ filters: {} });
			},

			getFilteredTasks: () => {
				const { tasks, filters } = get();
				let filteredTasks = [...tasks];

				if (filters.priority) {
					filteredTasks = filteredTasks.filter((task) => task.priority === filters.priority);
				}

				if (filters.assignee) {
					filteredTasks = filteredTasks.filter((task) => task.assignee?.toLowerCase().includes(filters.assignee!.toLowerCase()));
				}

				if (filters.tags && filters.tags.length > 0) {
					filteredTasks = filteredTasks.filter((task) => filters.tags!.some((tag) => task.tags.includes(tag)));
				}

				if (filters.searchTerm) {
					const searchTerm = filters.searchTerm.toLowerCase();
					filteredTasks = filteredTasks.filter((task) => task.title.toLowerCase().includes(searchTerm) || task.description.toLowerCase().includes(searchTerm));
				}

				return filteredTasks;
			},

			getTasksByStatus: (status) => {
				const { tasks } = get();
				return tasks.filter((task) => task.status === status);
			},

			setTasks: (newTasks) => {
				set(() => ({
					tasks: newTasks,
					columns: getInitialColumns(newTasks),
				}));
			},

			setColumns: (newColumns) => {
				set(() => ({
					columns: newColumns,
				}));
			},

			addColumn: (columnData) => {
				const newColumnId = generateId();
				const newColumn: TaskColumn = {
					...columnData,
					id: newColumnId,
					tasks: [],
				};

				set((state) => ({
					columns: [...state.columns, newColumn],
				}));
			},
		}),
		{
			name: "task-storage",
			storage: createJSONStorage(() => localStorage),
			onRehydrateStorage: () => (state) => {
				// If localStorage is empty (first time load), use dummy data
				if (!state || state.tasks.length === 0) {
					if (state) {
						state.tasks = dummyTasks;
						state.columns = getInitialColumns(dummyTasks);
					}
				}
			},
		}
	)
);
