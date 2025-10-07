import React from "react";
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonChip, IonIcon, IonButton, IonButtons, IonAvatar, IonProgressBar, IonLabel } from "@ionic/react";
import { calendarOutline, createOutline, trashOutline, checkmarkOutline, chatbubbleOutline } from "ionicons/icons";
import { Task } from "../types";

interface TaskCardProps {
	task: Task;
	onEdit: (task: Task) => void;
	onDelete: (taskId: string) => void;
}

const getTaskTypeColor = (type: string): string => {
	switch (type) {
		case "Feature":
			return "primary";
		case "Bug":
			return "danger";
		case "Issue":
			return "warning";
		default:
			return "medium";
	}
};

const formatDate = (dateString: string): string => {
	return new Date(dateString).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
	});
};

// Dummy images for tasks
const getTaskImage = (taskId: string): string => {
	const images = [
		"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop", // Modern living room
		"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop", // Abstract geometric
		"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop", // Modern building
		"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop", // Modern kitchen
		"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop", // Contemporary design
		"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop", // Architecture
	];
	return images[parseInt(taskId) % images.length];
};

// Dummy avatars for assignees
const getAssigneeAvatar = (assignee: string): string => {
	const avatars = ["https://i.pravatar.cc/32?img=1", "https://i.pravatar.cc/32?img=2", "https://i.pravatar.cc/32?img=3", "https://i.pravatar.cc/32?img=4", "https://i.pravatar.cc/32?img=5"];
	return avatars[assignee.length % avatars.length];
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
	const taskType = task.tags[0] || "Feature";
	const progress = Math.floor(Math.random() * 100);
	const subtasksCompleted = Math.floor(Math.random() * 20);
	const subtasksTotal = subtasksCompleted + Math.floor(Math.random() * 10);
	const commentsCount = Math.floor(Math.random() * 50);

	return (
		<IonCard className="modern-task-card">
			{/* Task Image */}
			<div className="task-image-container">
				<img src={getTaskImage(task.id)} alt={task.title} className="task-image" />
			</div>

			<IonCardHeader className="task-header">
				<div className="task-type-badge">
					<IonChip color={getTaskTypeColor(taskType)} className="type-chip">
						<IonLabel>{taskType}</IonLabel>
					</IonChip>
				</div>

				<IonCardTitle className="task-title">{task.title}</IonCardTitle>

				{/* Progress Bar */}
				<div className="task-progress">
					<IonProgressBar value={progress / 100} color={progress === 100 ? "success" : "primary"} className="progress-bar" />
				</div>
			</IonCardHeader>

			<IonCardContent className="task-content">
				{/* Task Details */}
				<div className="task-details">
					{task.dueDate && (
						<div className="detail-item">
							<IonIcon icon={calendarOutline} className="detail-icon" />
							<span className="detail-text">Due {formatDate(task.dueDate)}</span>
						</div>
					)}

					{subtasksTotal > 0 && (
						<div className="detail-item">
							<IonIcon icon={checkmarkOutline} className="detail-icon" />
							<span className="detail-text">
								{subtasksCompleted}/{subtasksTotal}
							</span>
						</div>
					)}

					{commentsCount > 0 && (
						<div className="detail-item">
							<IonIcon icon={chatbubbleOutline} className="detail-icon" />
							<span className="detail-text">{commentsCount}</span>
						</div>
					)}
				</div>

				{/* Assignees */}
				<div className="task-assignees">
					{task.assignee && (
						<IonAvatar className="assignee-avatar">
							<img src={getAssigneeAvatar(task.assignee)} alt={task.assignee} />
						</IonAvatar>
					)}
					{/* Add more assignees if needed */}
					{Math.random() > 0.5 && (
						<IonAvatar className="assignee-avatar">
							<img src={getAssigneeAvatar("Additional User")} alt="Additional User" />
						</IonAvatar>
					)}
				</div>

				{/* Action Buttons */}
				<IonButtons className="task-actions">
					<IonButton fill="clear" size="small" onClick={() => onEdit(task)}>
						<IonIcon icon={createOutline} />
					</IonButton>
					<IonButton fill="clear" size="small" color="danger" onClick={() => onDelete(task.id)}>
						<IonIcon icon={trashOutline} />
					</IonButton>
				</IonButtons>
			</IonCardContent>
		</IonCard>
	);
};

export default TaskCard;
