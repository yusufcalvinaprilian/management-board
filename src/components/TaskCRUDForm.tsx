import React, { useState, useEffect, useRef } from "react";
import {
	IonModal,
	IonHeader,
	IonToolbar,
	IonTitle,
	IonContent,
	IonButton,
	IonButtons,
	IonLabel,
	IonInput,
	IonTextarea,
	IonSelect,
	IonSelectOption,
	IonChip,
	IonIcon,
	IonGrid,
	IonRow,
	IonCol,
	IonCheckbox,
	IonAvatar,
	IonProgressBar,
} from "@ionic/react";
import { closeOutline, addOutline, cloudUploadOutline, timeOutline, createOutline } from "ionicons/icons";
import { Task, TaskPriority, TaskStatus } from "../types";
import TaskCalendar from "./TaskCalendar";

interface TaskCRUDFormProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
	task?: Task;
}

interface Subtask {
	id: string;
	text: string;
	completed: boolean;
}

interface Activity {
	id: string;
	type: string;
	message: string;
	timestamp: string;
	user: string;
}

const TaskCRUDForm: React.FC<TaskCRUDFormProps> = ({ isOpen, onClose, onSubmit, task }) => {
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		status: "todo" as TaskStatus,
		priority: "medium" as TaskPriority,
		assignee: "",
		dueDate: "",
		tags: [] as string[],
		coverImage: "",
		isComplete: false,
	});

	const [subtasks, setSubtasks] = useState<Subtask[]>([]);
	const [newSubtask, setNewSubtask] = useState("");
	const [attachments, setAttachments] = useState<File[]>([]);
	const [activities] = useState<Activity[]>([]);
	const [newTag, setNewTag] = useState("");
	const [selectedDate, setSelectedDate] = useState<Date | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const coverImageRef = useRef<HTMLInputElement>(null);

	const teamMembers = [
		{ id: 1, name: "John Doe", avatar: "https://i.pravatar.cc/32?img=1" },
		{ id: 2, name: "Jane Smith", avatar: "https://i.pravatar.cc/32?img=2" },
		{ id: 3, name: "Mike Johnson", avatar: "https://i.pravatar.cc/32?img=3" },
		{ id: 4, name: "Sarah Wilson", avatar: "https://i.pravatar.cc/32?img=4" },
		{ id: 5, name: "Alex Brown", avatar: "https://i.pravatar.cc/32?img=5" },
	];

	useEffect(() => {
		if (task) {
			setFormData({
				title: task.title,
				description: task.description,
				status: task.status,
				priority: task.priority,
				assignee: task.assignee || "",
				dueDate: task.dueDate || "",
				tags: task.tags,
				coverImage: "",
				isComplete: task.status === "done",
			});
			// Set selected date from task due date
			if (task.dueDate) {
				setSelectedDate(new Date(task.dueDate));
			} else {
				setSelectedDate(null);
			}
		} else {
			setFormData({
				title: "",
				description: "",
				status: "todo",
				priority: "medium",
				assignee: "",
				dueDate: "",
				tags: [],
				coverImage: "",
				isComplete: false,
			});
			setSelectedDate(null);
		}
	}, [task, isOpen]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(formData);
		onClose();
	};

	const handleCoverImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = (e) => {
				setFormData((prev) => ({ ...prev, coverImage: e.target?.result as string }));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(event.target.files || []);
		setAttachments((prev) => [...prev, ...files]);
	};

	const addSubtask = () => {
		if (newSubtask.trim()) {
			const subtask: Subtask = {
				id: Date.now().toString(),
				text: newSubtask.trim(),
				completed: false,
			};
			setSubtasks((prev) => [...prev, subtask]);
			setNewSubtask("");
		}
	};

	const toggleSubtask = (id: string) => {
		setSubtasks((prev) => prev.map((subtask) => (subtask.id === id ? { ...subtask, completed: !subtask.completed } : subtask)));
	};

	const removeSubtask = (id: string) => {
		setSubtasks((prev) => prev.filter((subtask) => subtask.id !== id));
	};

	const addTag = () => {
		if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
			setFormData((prev) => ({
				...prev,
				tags: [...prev.tags, newTag.trim()],
			}));
			setNewTag("");
		}
	};

	const removeTag = (tagToRemove: string) => {
		setFormData((prev) => ({
			...prev,
			tags: prev.tags.filter((tag) => tag !== tagToRemove),
		}));
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			addTag();
		}
	};

	const handleDateChange = (date: Date | null) => {
		setSelectedDate(date);
		if (date) {
			setFormData((prev) => ({
				...prev,
				dueDate: date.toISOString().split("T")[0],
			}));
		} else {
			setFormData((prev) => ({
				...prev,
				dueDate: "",
			}));
		}
	};

	const completedSubtasks = subtasks.filter((subtask) => subtask.completed).length;
	const totalSubtasks = subtasks.length;
	const progressPercentage = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

	return (
		<IonModal isOpen={isOpen} onDidDismiss={onClose} className="task-crud-modal">
			<IonHeader>
				<IonToolbar>
					<IonTitle>Task Details</IonTitle>
					<IonButtons slot="end">
						<IonButton onClick={onClose}>
							<IonIcon icon={closeOutline} />
						</IonButton>
					</IonButtons>
				</IonToolbar>
			</IonHeader>

			<IonContent className="task-crud-content">
				<form onSubmit={handleSubmit}>
					<IonGrid className="task-crud-grid">
						<IonRow>
							{/* Left Column */}
							<IonCol size="12" sizeMd="6" className="left-column">
								{/* Mark Complete Checkbox */}
								<div className="mark-complete-section">
									<IonCheckbox checked={formData.isComplete} onIonChange={(e) => setFormData((prev) => ({ ...prev, isComplete: e.detail.checked }))} />
									<IonLabel>Mark Complete</IonLabel>
								</div>

								{/* Cover Image */}
								<div className="cover-image-section">
									<div className="cover-image-placeholder" onClick={() => coverImageRef.current?.click()}>
										{formData.coverImage ? (
											<img src={formData.coverImage} alt="Cover" className="cover-image" />
										) : (
											<div className="cover-image-empty">
												<IonIcon icon={cloudUploadOutline} />
												<span>Add Cover Image</span>
											</div>
										)}
									</div>
									<input type="file" ref={coverImageRef} accept="image/*" onChange={handleCoverImageUpload} style={{ display: "none" }} />
								</div>

								{/* Task Title */}
								<div className="task-title-section">
									<IonInput value={formData.title} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, title: e.detail.value }))} placeholder="Enter task title" className="task-title-input" />
									<IonIcon icon={createOutline} className="edit-icon" />
								</div>

								{/* Assignee */}
								<div className="assignee-section">
									<IonLabel className="section-label">Assignee</IonLabel>
									<div className="assignee-avatars">
										{teamMembers.slice(0, 4).map((member) => (
											<IonAvatar key={member.id} className="assignee-avatar">
												<img src={member.avatar} alt={member.name} />
											</IonAvatar>
										))}
										<IonChip color="primary" className="more-assignees">
											+2
										</IonChip>
										<IonButton fill="clear" size="small" className="add-assignee-btn">
											<IonIcon icon={addOutline} />
										</IonButton>
									</div>
								</div>

								{/* Due Date */}
								<div className="due-date-section">
									<IonLabel className="section-label">Due Date</IonLabel>
									<TaskCalendar value={selectedDate} onChange={handleDateChange} placeholder="Select due date" className="due-date-calendar" />
								</div>

								{/* Board */}
								<div className="board-section">
									<IonLabel className="section-label">Board</IonLabel>
									<IonSelect value="northern-light" className="board-select">
										<IonSelectOption value="northern-light">Northern Light</IonSelectOption>
										<IonSelectOption value="southern-light">Southern Light</IonSelectOption>
									</IonSelect>
								</div>

								{/* Column */}
								<div className="column-section">
									<IonLabel className="section-label">Column</IonLabel>
									<IonSelect value={formData.status} onIonChange={(e: CustomEvent) => setFormData((prev) => ({ ...prev, status: e.detail.value as TaskStatus }))} className="column-select">
										<IonSelectOption value="todo">To Do</IonSelectOption>
										<IonSelectOption value="in-progress">In Progress</IonSelectOption>
										<IonSelectOption value="review">Review</IonSelectOption>
										<IonSelectOption value="done">Done</IonSelectOption>
									</IonSelect>
								</div>

								{/* Label */}
								<div className="label-section">
									<IonLabel className="section-label">Label</IonLabel>
									<IonSelect placeholder="Select label" className="label-select">
										<IonSelectOption value="feature">Feature</IonSelectOption>
										<IonSelectOption value="bug">Bug</IonSelectOption>
										<IonSelectOption value="issue">Issue</IonSelectOption>
									</IonSelect>
								</div>

								{/* Priority */}
								<div className="priority-section">
									<IonLabel className="section-label">Priority</IonLabel>
									<IonSelect value={formData.priority} onIonChange={(e: CustomEvent) => setFormData((prev) => ({ ...prev, priority: e.detail.value as TaskPriority }))} className="priority-select">
										<IonSelectOption value="low">Low</IonSelectOption>
										<IonSelectOption value="medium">Medium</IonSelectOption>
										<IonSelectOption value="high">High</IonSelectOption>
										<IonSelectOption value="urgent">Urgent</IonSelectOption>
									</IonSelect>
								</div>

								{/* Tags */}
								<div className="tags-section">
									<IonLabel className="section-label">Tags</IonLabel>
									<div className="tags-container">
										<div className="tags-list">
											{formData.tags.map((tag, index) => (
												<IonChip key={index} color="primary">
													<IonLabel>{tag}</IonLabel>
													<IonIcon icon={closeOutline} onClick={() => removeTag(tag)} style={{ cursor: "pointer" }} />
												</IonChip>
											))}
										</div>
										<div className="add-tag">
											<IonInput value={newTag} onIonInput={(e: CustomEvent) => setNewTag(e.detail.value)} placeholder="Add tag" onKeyPress={handleKeyPress} />
											<IonButton fill="outline" onClick={addTag}>
												<IonIcon icon={addOutline} />
											</IonButton>
										</div>
									</div>
								</div>

								{/* Description */}
								<div className="description-section">
									<IonLabel className="section-label">Description</IonLabel>
									<IonTextarea value={formData.description} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, description: e.detail.value }))} placeholder="Enter task description" rows={4} className="description-textarea" />
								</div>
							</IonCol>

							{/* Right Column */}
							<IonCol size="12" sizeMd="6" className="right-column">
								{/* Description (Right) */}
								<div className="description-section-right">
									<IonLabel className="section-label">Description</IonLabel>
									<IonTextarea value={formData.description} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, description: e.detail.value }))} placeholder="Enter task description" rows={4} className="description-textarea" />
								</div>

								{/* Attachments */}
								<div className="attachments-section">
									<IonLabel className="section-label">Attachments</IonLabel>
									<div className="attachment-dropzone" onClick={() => fileInputRef.current?.click()}>
										<IonIcon icon={cloudUploadOutline} />
										<span>Drag & Drop files here or browse from device</span>
									</div>
									<input type="file" ref={fileInputRef} multiple onChange={handleFileUpload} style={{ display: "none" }} />
									{attachments.length > 0 && (
										<div className="attachment-list">
											{attachments.map((file, index) => (
												<IonChip key={index} color="medium">
													<IonLabel>{file.name}</IonLabel>
												</IonChip>
											))}
										</div>
									)}
								</div>

								{/* Check List */}
								<div className="checklist-section">
									<IonLabel className="section-label">Check List</IonLabel>
									<div className="checklist-progress">
										<span className="progress-text">
											{completedSubtasks}/{totalSubtasks}
										</span>
										<IonProgressBar value={progressPercentage / 100} color="primary" />
									</div>
									<div className="subtasks-list">
										{subtasks.map((subtask) => (
											<div key={subtask.id} className="subtask-item">
												<IonCheckbox checked={subtask.completed} onIonChange={() => toggleSubtask(subtask.id)} />
												<IonInput value={subtask.text} className="subtask-input" readonly />
												<IonButton fill="clear" size="small" onClick={() => removeSubtask(subtask.id)}>
													<IonIcon icon={closeOutline} />
												</IonButton>
											</div>
										))}
									</div>
									<div className="add-subtask">
										<IonInput value={newSubtask} onIonInput={(e: CustomEvent) => setNewSubtask(e.detail.value)} placeholder="Add subtask" onKeyPress={(e) => e.key === "Enter" && addSubtask()} />
										<IonButton fill="outline" onClick={addSubtask}>
											<IonIcon icon={addOutline} />
										</IonButton>
									</div>
								</div>

								{/* Activity */}
								<div className="activity-section">
									<IonLabel className="section-label">Activity</IonLabel>
									<div className="activity-list">
										{activities.length === 0 ? (
											<div className="activity-empty">
												<IonIcon icon={timeOutline} />
												<span>No activity yet</span>
											</div>
										) : (
											activities.map((activity) => (
												<div key={activity.id} className="activity-item">
													<IonAvatar className="activity-avatar">
														<img src={`https://i.pravatar.cc/24?img=${Math.floor(Math.random() * 10)}`} alt={activity.user} />
													</IonAvatar>
													<div className="activity-content">
														<span className="activity-message">{activity.message}</span>
														<span className="activity-time">{activity.timestamp}</span>
													</div>
												</div>
											))
										)}
									</div>
								</div>
							</IonCol>
						</IonRow>
					</IonGrid>

					{/* Action Buttons */}
					<div className="action-buttons">
						<IonButton fill="clear" onClick={onClose} className="discard-btn">
							Discard
						</IonButton>
						<IonButton type="submit" className="save-btn" disabled={!formData.title.trim()}>
							Save
						</IonButton>
					</div>
				</form>
			</IonContent>
		</IonModal>
	);
};

export default TaskCRUDForm;
