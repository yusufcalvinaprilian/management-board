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
	order?: number;
}

export type TaskStatus = "todo" | "in-progress" | "review" | "done";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface TaskColumn {
	id: string;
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
	reorderTask: (taskId: string, sourceIndex: number, destinationIndex: number, columnId: string) => void;
	setFilters: (filters: Partial<FilterOptions>) => void;
	clearFilters: () => void;
	getFilteredTasks: () => Task[];
	getTasksByStatus: (status: TaskStatus) => Task[];
	setTasks: (tasks: Task[]) => void;
	setColumns: (columns: TaskColumn[]) => void;
	addColumn: (column: Omit<TaskColumn, "id" | "tasks">) => void;
}
