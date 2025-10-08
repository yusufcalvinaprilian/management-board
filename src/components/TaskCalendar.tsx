import React, { useState } from "react";
import Calendar from "react-calendar";
import { IonButton, IonIcon, IonPopover, IonContent, IonCard, IonCardContent } from "@ionic/react";
import { calendarOutline, closeOutline } from "ionicons/icons";
import "react-calendar/dist/Calendar.css";

interface TaskCalendarProps {
	value: Date | null;
	onChange: (date: Date | null) => void;
	placeholder?: string;
	className?: string;
}

const TaskCalendar: React.FC<TaskCalendarProps> = ({ value, onChange, placeholder = "Select date", className = "" }) => {
	const [isOpen, setIsOpen] = useState(false);

	const formatDate = (date: Date | null): string => {
		if (!date) return "";
		return date.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		});
	};

	const handleDateChange = (value: any, event: React.MouseEvent<HTMLButtonElement>) => {
		if (value instanceof Date) {
			onChange(value);
		} else if (Array.isArray(value) && value.length > 0) {
			onChange(value[0]);
		} else {
			onChange(null);
		}
		setIsOpen(false);
	};

	const handleClearDate = () => {
		onChange(null);
		setIsOpen(false);
	};

	return (
		<div className={`task-calendar-container ${className}`}>
			<IonButton fill="outline" className="calendar-trigger" onClick={() => setIsOpen(true)} id="calendar-trigger">
				<IonIcon icon={calendarOutline} slot="start" />
				{value ? formatDate(value) : placeholder}
			</IonButton>

			<IonPopover trigger="calendar-trigger" isOpen={isOpen} onDidDismiss={() => setIsOpen(false)} className="calendar-popover" showBackdrop={true} backdropDismiss={true}>
				<IonContent>
					<IonCard className="calendar-card">
						<IonCardContent className="calendar-content">
							<div className="calendar-header">
								<h3>Select Date</h3>
								<IonButton fill="clear" size="small" onClick={handleClearDate} className="clear-date-btn">
									<IonIcon icon={closeOutline} />
								</IonButton>
							</div>
							<Calendar onChange={handleDateChange} value={value || undefined} className="react-calendar" calendarType="gregory" showNeighboringMonth={false} tileClassName="calendar-tile" />
						</IonCardContent>
					</IonCard>
				</IonContent>
			</IonPopover>
		</div>
	);
};

export default TaskCalendar;
