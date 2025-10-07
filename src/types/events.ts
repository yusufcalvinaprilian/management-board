import { TaskPriority, TaskStatus } from "./index";

// Ionic event types
export interface IonSelectChangeEvent {
	detail: {
		value: string;
	};
}

export interface IonInputChangeEvent {
	detail: {
		value: string;
	};
}

export interface IonDatetimeChangeEvent {
	detail: {
		value: string | string[];
	};
}

export interface IonSearchbarChangeEvent {
	detail: {
		value: string | null | undefined;
	};
}

// Form data types
export interface TaskFormData {
	title: string;
	description: string;
	status: TaskStatus;
	priority: TaskPriority;
	assignee: string;
	dueDate: string;
	tags: string[];
}

// Event handler types
export type SelectChangeHandler = (event: IonSelectChangeEvent) => void;
export type InputChangeHandler = (event: IonInputChangeEvent) => void;
export type DatetimeChangeHandler = (event: IonDatetimeChangeEvent) => void;
export type SearchbarChangeHandler = (event: IonSearchbarChangeEvent) => void;
