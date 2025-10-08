import React from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { IonIcon, IonButton } from "@ionic/react";
import { addOutline, ellipsisVerticalOutline, flashOutline } from "ionicons/icons";
import { Task, TaskStatus } from "../types";
import TaskCard from "./TaskCard";
import TaskCRUDForm from "./TaskCRUDForm";
import AddNewList from "./AddNewList";
import { useTaskStore } from "../store/taskStore";

const TaskBoard: React.FC = () => {
	const { columns, addTask, updateTask, deleteTask, moveTask, reorderTask, getFilteredTasks } = useTaskStore();

	const [isFormOpen, setIsFormOpen] = React.useState(false);
	const [editingTask, setEditingTask] = React.useState<Task | undefined>();
	const [selectedColumn, setSelectedColumn] = React.useState<string | null>(null);

	const handleDragEnd = (result: DropResult) => {
		const { destination, source, draggableId } = result;

		// Jika tidak ada destination, tidak melakukan apa-apa
		if (!destination) {
			return;
		}

		// Jika task dipindahkan ke posisi yang sama, tidak melakukan apa-apa
		if (destination.droppableId === source.droppableId && destination.index === source.index) {
			return;
		}

		// Dapatkan task yang sedang di-drag
		const sourceColumn = columns.find((col) => col.id === source.droppableId);
		const destinationColumn = columns.find((col) => col.id === destination.droppableId);

		if (!sourceColumn || !destinationColumn) {
			return;
		}

		// Jika dipindahkan dalam kolom yang sama (reordering)
		if (source.droppableId === destination.droppableId) {
			reorderTask(draggableId, source.index, destination.index, source.droppableId);
			return;
		}

		// Jika dipindahkan antar kolom
		const newStatus = destination.droppableId as TaskStatus;
		moveTask(draggableId, newStatus);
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

					{/* Add New List Button */}
					<div className="add-new-list-container">
						<AddNewList />
					</div>
				</div>
			</DragDropContext>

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
