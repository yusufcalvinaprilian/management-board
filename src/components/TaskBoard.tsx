import React from "react";
import { DndContext, DragEndEvent, DragStartEvent, DragOverlay, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IonIcon, IonButton } from "@ionic/react";
import { addOutline, ellipsisVerticalOutline, flashOutline } from "ionicons/icons";
import { Task, TaskStatus } from "../types";
import TaskCard from "./TaskCard";
import TaskCRUDForm from "./TaskCRUDForm";
import AddNewList from "./AddNewList";
import { useTaskStore } from "../store/taskStore";

// Sortable Task Item Component
const SortableTaskItem: React.FC<{ task: Task; onEdit: (task: Task) => void; onDelete: (taskId: string) => void }> = ({ task, onEdit, onDelete }) => {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
		id: task.id,
		data: {
			type: "task",
			task,
		},
	});

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1,
	};

	return (
		<div ref={setNodeRef} style={style} {...attributes} {...listeners} className={`task-item ${isDragging ? "dragging" : ""}`}>
			<TaskCard task={task} onEdit={onEdit} onDelete={onDelete} />
		</div>
	);
};

const TaskBoard: React.FC = () => {
	const { columns, addTask, updateTask, deleteTask, moveTask, reorderTask, getFilteredTasks } = useTaskStore();

	const [isFormOpen, setIsFormOpen] = React.useState(false);
	const [editingTask, setEditingTask] = React.useState<Task | undefined>();
	const [selectedColumn, setSelectedColumn] = React.useState<string | null>(null);
	const [activeId, setActiveId] = React.useState<string | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		})
	);

	const handleDragStart = (event: DragStartEvent) => {
		setActiveId(event.active.id as string);
	};

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		setActiveId(null);

		if (!over) return;

		const activeId = active.id as string;
		const overId = over.id as string;

		// Get the task being dragged
		const activeTask = columns.flatMap((col) => getColumnTasks(col.id)).find((task) => task.id === activeId);
		if (!activeTask) return;

		// Find source column
		const sourceColumn = columns.find((col) => col.id === activeTask.status);
		if (!sourceColumn) return;

		// Check if dropping on another task
		const overTask = columns.flatMap((col) => getColumnTasks(col.id)).find((task) => task.id === overId);

		if (overTask) {
			// Dropping on another task
			const destinationColumn = columns.find((col) => col.id === overTask.status);
			if (!destinationColumn) return;

			// If moving within the same column (reordering)
			if (sourceColumn.id === destinationColumn.id) {
				const tasks = getColumnTasks(sourceColumn.id);
				const oldIndex = tasks.findIndex((task) => task.id === activeId);
				const newIndex = tasks.findIndex((task) => task.id === overId);

				if (oldIndex !== newIndex) {
					reorderTask(activeId, oldIndex, newIndex, sourceColumn.id);
				}
			} else {
				// Moving between columns
				moveTask(activeId, destinationColumn.id as TaskStatus);
			}
		} else {
			// Dropping on empty space - try to find column by overId
			const destinationColumn = columns.find((col) => col.id === overId);
			if (destinationColumn && sourceColumn.id !== destinationColumn.id) {
				moveTask(activeId, destinationColumn.id as TaskStatus);
			}
		}
	};

	const handleCreateTask = (columnId?: string) => {
		setEditingTask(undefined);
		setSelectedColumn(columnId || null);
		setIsFormOpen(true);
	};

	const handleEditTask = (task: Task) => {
		setEditingTask(task);
		setIsFormOpen(true);
	};

	const handleSubmitTask = (taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
		if (editingTask) {
			updateTask(editingTask.id, taskData);
		} else {
			const finalTaskData = selectedColumn ? { ...taskData, status: selectedColumn as TaskStatus } : taskData;
			addTask(finalTaskData);
		}
		setIsFormOpen(false);
		setEditingTask(undefined);
		setSelectedColumn(null);
	};

	const handleDeleteTask = (taskId: string) => {
		if (window.confirm("Are you sure you want to delete this task?")) {
			deleteTask(taskId);
		}
	};

	const getColumnTasks = (columnId: string) => {
		const filteredTasks = getFilteredTasks();
		return filteredTasks.filter((task) => task.status === columnId).sort((a, b) => (a.order || 0) - (b.order || 0));
	};

	const getColumnTitle = (columnId: string): string => {
		const column = columns.find((col) => col.id === columnId);
		return column ? column.title : columnId;
	};

	return (
		<div className="modern-kanban-board">
			<DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
				<div className="kanban-container">
					{columns.map((column, columnIndex) => {
						const columnTasks = getColumnTasks(column.id);

						return (
							<div key={column.id} className="kanban-column">
								{/* Column Header */}
								<div className="column-header">
									<div className="column-title-section">
										<h3 className="column-title">{getColumnTitle(column.id)}</h3>
										<span className="task-count">({columnTasks.length})</span>
									</div>
									<div className="column-actions">
										<IonButton fill="clear" size="small" className="add-task-btn" onClick={() => handleCreateTask(column.id)}>
											<IonIcon icon={addOutline} />
										</IonButton>
										<IonButton fill="clear" size="small" className="column-menu-btn">
											<IonIcon icon={ellipsisVerticalOutline} />
										</IonButton>
									</div>
								</div>

								{/* Lightning bolt between columns */}
								{columnIndex < columns.length - 1 && (
									<div className="column-separator">
										<IonIcon icon={flashOutline} className="separator-icon" />
									</div>
								)}

								{/* Task List */}
								<div className="task-list-container">
									<SortableContext items={columnTasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
										<div className="task-list" data-column-id={column.id}>
											{columnTasks.map((task) => (
												<SortableTaskItem key={task.id} task={task} onEdit={handleEditTask} onDelete={handleDeleteTask} />
											))}

											{columnTasks.length === 0 && (
												<div className="empty-column">
													<p>No tasks in this column</p>
												</div>
											)}
										</div>
									</SortableContext>
								</div>
							</div>
						);
					})}

					{/* Add New List Button */}
					<div className="add-new-list-container">
						<AddNewList />
					</div>
				</div>

				<DragOverlay>
					{activeId ? (
						<div className="task-item dragging">
							<TaskCard task={columns.flatMap((col) => getColumnTasks(col.id)).find((task) => task.id === activeId)!} onEdit={handleEditTask} onDelete={handleDeleteTask} />
						</div>
					) : null}
				</DragOverlay>
			</DndContext>

			{/* Task CRUD Form Modal */}
			<TaskCRUDForm
				isOpen={isFormOpen}
				onClose={() => {
					setIsFormOpen(false);
					setEditingTask(undefined);
					setSelectedColumn(null);
				}}
				onSubmit={handleSubmitTask}
				task={editingTask}
			/>
		</div>
	);
};

export default TaskBoard;
