export interface Task {
	id: string;
	title: string;
	description: string;
	status: TaskStatus;
	priority: TaskPriority;
	assignee?: string;
	dueDate?: string;
	createdAt: string;
	updatedAt: string;
	tags: string[];
}

export type TaskStatus = "todo" | "in-progress" | "review" | "done";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface TaskColumn {
	id: TaskStatus;
	title: string;
	tasks: Task[];
}

export interface FilterOptions {
	priority?: TaskPriority;
	assignee?: string;
	tags?: string[];
	searchTerm?: string;
}

export interface TaskStore {
	tasks: Task[];
	columns: TaskColumn[];
	filters: FilterOptions;

	// Actions
	addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
	updateTask: (id: string, updates: Partial<Task>) => void;
	deleteTask: (id: string) => void;
	moveTask: (taskId: string, newStatus: TaskStatus) => void;
	setFilters: (filters: Partial<FilterOptions>) => void;
	clearFilters: () => void;
	getFilteredTasks: () => Task[];
	getTasksByStatus: (status: TaskStatus) => Task[];
}
