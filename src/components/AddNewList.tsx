import React, { useState } from "react";
import { IonButton, IonIcon, IonPopover, IonContent, IonItem, IonLabel, IonInput, IonTextarea } from "@ionic/react";
import { addOutline } from "ionicons/icons";
import { useTaskStore } from "../store/taskStore";

const AddNewList: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [columnTitle, setColumnTitle] = useState("");
	const [columnDescription, setColumnDescription] = useState("");
	const { addColumn } = useTaskStore();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (columnTitle.trim()) {
			addColumn({
				title: columnTitle.trim(),
			});
			setColumnTitle("");
			setColumnDescription("");
			setIsOpen(false);
		}
	};

	const handleCancel = () => {
		setColumnTitle("");
		setColumnDescription("");
		setIsOpen(false);
	};

	return (
		<>
			<IonButton id="add-new-list-trigger" fill="outline" color="medium" className="add-new-list-btn">
				<IonIcon icon={addOutline} slot="start" />
				Add new List
			</IonButton>

			<IonPopover trigger="add-new-list-trigger" isOpen={isOpen} onDidDismiss={() => setIsOpen(false)} className="add-new-list-popover">
				<IonContent>
					<div className="add-new-list-content">
						<div className="add-new-list-header">
							<h3>Add New List</h3>
						</div>

						<form onSubmit={handleSubmit}>
							<IonItem>
								<IonLabel position="stacked">List Name *</IonLabel>
								<IonInput value={columnTitle} onIonInput={(e: CustomEvent) => setColumnTitle(e.detail.value)} placeholder="Enter list name" required autofocus />
							</IonItem>

							<IonItem>
								<IonLabel position="stacked">Description (Optional)</IonLabel>
								<IonTextarea value={columnDescription} onIonInput={(e: CustomEvent) => setColumnDescription(e.detail.value)} placeholder="Enter list description" rows={3} />
							</IonItem>

							<div className="add-new-list-actions">
								<IonButton type="button" fill="clear" color="medium" onClick={handleCancel}>
									Cancel
								</IonButton>
								<IonButton type="submit" color="primary" disabled={!columnTitle.trim()}>
									Create List
								</IonButton>
							</div>
						</form>
					</div>
				</IonContent>
			</IonPopover>
		</>
	);
};

export default AddNewList;
