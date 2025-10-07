import React, { useState, useEffect } from "react";
import { IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons, IonItem, IonLabel, IonInput, IonTextarea, IonSelect, IonSelectOption, IonDatetime, IonChip, IonIcon, IonGrid, IonRow, IonCol } from "@ionic/react";
import { closeOutline, addOutline } from "ionicons/icons";
import { Task, TaskPriority, TaskStatus } from "../types";
import { TaskFormData } from "../types/events";

interface TaskFormProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
	task?: Task;
}

const TaskForm: React.FC<TaskFormProps> = ({ isOpen, onClose, onSubmit, task }) => {
	const [formData, setFormData] = useState<TaskFormData>({
		title: "",
		description: "",
		status: "todo",
		priority: "medium",
		assignee: "",
		dueDate: "",
		tags: [],
	});

	const [newTag, setNewTag] = useState("");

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
			});
		} else {
			setFormData({
				title: "",
				description: "",
				status: "todo",
				priority: "medium",
				assignee: "",
				dueDate: "",
				tags: [],
			});
		}
	}, [task, isOpen]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(formData);
		onClose();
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

	return (
		<IonModal isOpen={isOpen} onDidDismiss={onClose}>
			<IonHeader>
				<IonToolbar>
					<IonTitle>{task ? "Edit Task" : "Create New Task"}</IonTitle>
					<IonButtons slot="end">
						<IonButton onClick={onClose}>
							<IonIcon icon={closeOutline} />
						</IonButton>
					</IonButtons>
				</IonToolbar>
			</IonHeader>

			<IonContent>
				<form onSubmit={handleSubmit}>
					<IonItem>
						<IonLabel position="stacked">Title *</IonLabel>
						<IonInput value={formData.title} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, title: e.detail.value }))} placeholder="Enter task title" required />
					</IonItem>

					<IonItem>
						<IonLabel position="stacked">Description</IonLabel>
						<IonTextarea value={formData.description} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, description: e.detail.value }))} placeholder="Enter task description" rows={3} />
					</IonItem>

					<IonGrid>
						<IonRow>
							<IonCol size="6">
								<IonItem>
									<IonLabel position="stacked">Status</IonLabel>
									<IonSelect value={formData.status} onIonChange={(e: CustomEvent) => setFormData((prev) => ({ ...prev, status: e.detail.value as TaskStatus }))}>
										<IonSelectOption value="todo">To Do</IonSelectOption>
										<IonSelectOption value="in-progress">In Progress</IonSelectOption>
										<IonSelectOption value="review">Review</IonSelectOption>
										<IonSelectOption value="done">Done</IonSelectOption>
									</IonSelect>
								</IonItem>
							</IonCol>
							<IonCol size="6">
								<IonItem>
									<IonLabel position="stacked">Priority</IonLabel>
									<IonSelect value={formData.priority} onIonChange={(e: CustomEvent) => setFormData((prev) => ({ ...prev, priority: e.detail.value as TaskPriority }))}>
										<IonSelectOption value="low">Low</IonSelectOption>
										<IonSelectOption value="medium">Medium</IonSelectOption>
										<IonSelectOption value="high">High</IonSelectOption>
										<IonSelectOption value="urgent">Urgent</IonSelectOption>
									</IonSelect>
								</IonItem>
							</IonCol>
						</IonRow>
					</IonGrid>

					<IonItem>
						<IonLabel position="stacked">Assignee</IonLabel>
						<IonInput value={formData.assignee} onIonInput={(e: CustomEvent) => setFormData((prev) => ({ ...prev, assignee: e.detail.value }))} placeholder="Enter assignee name" />
					</IonItem>

					<IonItem>
						<IonLabel position="stacked">Due Date</IonLabel>
						<IonDatetime
							value={formData.dueDate}
							onIonChange={(e: CustomEvent) => {
								const value = e.detail.value;
								const dateValue = Array.isArray(value) ? value[0] : value;
								setFormData((prev) => ({ ...prev, dueDate: dateValue || "" }));
							}}
							presentation="date"
						/>
					</IonItem>

					<IonItem>
						<IonLabel position="stacked">Tags</IonLabel>
						<div style={{ width: "100%", marginTop: "8px" }}>
							<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
								{formData.tags.map((tag, index) => (
									<IonChip key={index} color="primary">
										<IonLabel>{tag}</IonLabel>
										<IonIcon icon={closeOutline} onClick={() => removeTag(tag)} style={{ cursor: "pointer" }} />
									</IonChip>
								))}
							</div>
							<div style={{ display: "flex", gap: "8px" }}>
								<IonInput value={newTag} onIonInput={(e: CustomEvent) => setNewTag(e.detail.value)} placeholder="Add tag" onKeyPress={handleKeyPress} />
								<IonButton fill="outline" onClick={addTag}>
									<IonIcon icon={addOutline} />
								</IonButton>
							</div>
						</div>
					</IonItem>

					<div style={{ padding: "16px" }}>
						<IonButton expand="block" type="submit" disabled={!formData.title.trim()}>
							{task ? "Update Task" : "Create Task"}
						</IonButton>
					</div>
				</form>
			</IonContent>
		</IonModal>
	);
};

export default TaskForm;
