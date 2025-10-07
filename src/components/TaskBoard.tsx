import React from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { IonIcon, IonFab, IonFabButton, IonButton } from "@ionic/react";
import { addOutline, ellipsisVerticalOutline, flashOutline } from "ionicons/icons";
import { Task, TaskStatus } from "../types";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import { useTaskStore } from "../store/taskStore";

const TaskBoard: React.FC = () => {
	const { columns, addTask, updateTask, deleteTask, moveTask, getFilteredTasks } = useTaskStore();

	const [isFormOpen, setIsFormOpen] = React.useState(false);
	const [editingTask, setEditingTask] = React.useState<Task | undefined>();

	const handleDragEnd = (result: DropResult) => {
		const { destination, source, draggableId } = result;

		if (!destination) return;

		if (destination.droppableId === source.droppableId && destination.index === source.index) {
			return;
		}

		const newStatus = destination.droppableId as TaskStatus;
		moveTask(draggableId, newStatus);
	};

	const handleCreateTask = () => {
		setEditingTask(undefined);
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
			addTask(taskData);
		}
		setIsFormOpen(false);
		setEditingTask(undefined);
	};

	const handleDeleteTask = (taskId: string) => {
		if (window.confirm("Are you sure you want to delete this task?")) {
			deleteTask(taskId);
		}
	};

	const getColumnTasks = (status: TaskStatus) => {
		const filteredTasks = getFilteredTasks();
		return filteredTasks.filter((task) => task.status === status);
	};

	const getColumnTitle = (status: TaskStatus): string => {
		switch (status) {
			case "todo":
				return "To Do";
			case "in-progress":
				return "Doing";
			case "review":
				return "Review";
			case "done":
				return "Done";
			default:
				return status;
		}
	};

	return (
		<div className="modern-kanban-board">
			<DragDropContext onDragEnd={handleDragEnd}>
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
										<IonButton fill="clear" size="small" className="add-task-btn">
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
									<Droppable droppableId={column.id}>
										{(provided, snapshot) => (
											<div ref={provided.innerRef} {...provided.droppableProps} className={`task-list ${snapshot.isDraggingOver ? "dragging-over" : ""}`}>
												{columnTasks.map((task, index) => (
													<Draggable key={task.id} draggableId={task.id} index={index}>
														{(provided, snapshot) => (
															<div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className={`task-item ${snapshot.isDragging ? "dragging" : ""}`}>
																<TaskCard task={task} onEdit={handleEditTask} onDelete={handleDeleteTask} />
															</div>
														)}
													</Draggable>
												))}
												{provided.placeholder}

												{columnTasks.length === 0 && (
													<div className="empty-column">
														<p>No tasks in this column</p>
													</div>
												)}
											</div>
										)}
									</Droppable>
								</div>
							</div>
						);
					})}
				</div>
			</DragDropContext>

			{/* Floating Action Button */}
			<IonFab vertical="bottom" horizontal="end" slot="fixed">
				<IonFabButton onClick={handleCreateTask} className="add-task-fab">
					<IonIcon icon={addOutline} />
				</IonFabButton>
			</IonFab>

			{/* Task Form Modal */}
			<TaskForm
				isOpen={isFormOpen}
				onClose={() => {
					setIsFormOpen(false);
					setEditingTask(undefined);
				}}
				onSubmit={handleSubmitTask}
				task={editingTask}
			/>
		</div>
	);
};

export default TaskBoard;
