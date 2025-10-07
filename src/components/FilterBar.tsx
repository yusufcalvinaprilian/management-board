import React, { useState } from "react";
import { IonSearchbar, IonSelect, IonSelectOption, IonButton, IonChip, IonIcon, IonItem, IonLabel, IonGrid, IonRow, IonCol, IonPopover, IonContent } from "@ionic/react";
import { filterOutline, closeOutline } from "ionicons/icons";
import { FilterOptions, TaskPriority } from "../types";

interface FilterBarProps {
	filters: FilterOptions;
	onFiltersChange: (filters: Partial<FilterOptions>) => void;
	onClearFilters: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFiltersChange, onClearFilters }) => {
	const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

	const handleSearchChange = (event: CustomEvent) => {
		onFiltersChange({ searchTerm: event.detail.value || "" });
	};

	const handlePriorityChange = (event: CustomEvent) => {
		onFiltersChange({ priority: event.detail.value as TaskPriority });
	};

	const handleAssigneeChange = (event: CustomEvent) => {
		onFiltersChange({ assignee: event.detail.value });
	};

	const hasActiveFilters = () => {
		return !!(filters.searchTerm || filters.priority || filters.assignee || (filters.tags && filters.tags.length > 0));
	};

	const getActiveFiltersCount = () => {
		let count = 0;
		if (filters.searchTerm) count++;
		if (filters.priority) count++;
		if (filters.assignee) count++;
		if (filters.tags && filters.tags.length > 0) count++;
		return count;
	};

	return (
		<div className="filter-bar">
			<IonGrid>
				<IonRow>
					<IonCol size="12" sizeMd="8">
						<IonSearchbar value={filters.searchTerm || ""} onIonInput={handleSearchChange} placeholder="Search tasks..." showClearButton="focus" />
					</IonCol>
					<IonCol size="12" sizeMd="4">
						<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
							<IonButton id="advanced-filters-trigger" fill="outline" color="primary">
								<IonIcon icon={filterOutline} slot="start" />
								Filters
								{getActiveFiltersCount() > 0 && (
									<IonChip color="primary" style={{ marginLeft: "8px" }}>
										{getActiveFiltersCount()}
									</IonChip>
								)}
							</IonButton>

							{hasActiveFilters() && (
								<IonButton fill="clear" color="medium" onClick={onClearFilters}>
									Clear All
								</IonButton>
							)}
						</div>
					</IonCol>
				</IonRow>
			</IonGrid>

			<IonPopover trigger="advanced-filters-trigger" isOpen={showAdvancedFilters} onDidDismiss={() => setShowAdvancedFilters(false)}>
				<IonContent>
					<div style={{ padding: "16px" }}>
						<h3>Advanced Filters</h3>

						<IonItem>
							<IonLabel position="stacked">Priority</IonLabel>
							<IonSelect value={filters.priority || ""} onIonChange={handlePriorityChange} placeholder="Select priority">
								<IonSelectOption value="">All Priorities</IonSelectOption>
								<IonSelectOption value="low">Low</IonSelectOption>
								<IonSelectOption value="medium">Medium</IonSelectOption>
								<IonSelectOption value="high">High</IonSelectOption>
								<IonSelectOption value="urgent">Urgent</IonSelectOption>
							</IonSelect>
						</IonItem>

						<IonItem>
							<IonLabel position="stacked">Assignee</IonLabel>
							<IonSelect value={filters.assignee || ""} onIonChange={handleAssigneeChange} placeholder="Select assignee">
								<IonSelectOption value="">All Assignees</IonSelectOption>
								<IonSelectOption value="John Doe">John Doe</IonSelectOption>
								<IonSelectOption value="Jane Smith">Jane Smith</IonSelectOption>
								<IonSelectOption value="Mike Johnson">Mike Johnson</IonSelectOption>
								<IonSelectOption value="Sarah Wilson">Sarah Wilson</IonSelectOption>
								<IonSelectOption value="Alex Brown">Alex Brown</IonSelectOption>
								<IonSelectOption value="David Lee">David Lee</IonSelectOption>
								<IonSelectOption value="Emma Davis">Emma Davis</IonSelectOption>
								<IonSelectOption value="Tom Wilson">Tom Wilson</IonSelectOption>
							</IonSelect>
						</IonItem>

						<div style={{ marginTop: "16px" }}>
							<IonButton expand="block" onClick={() => setShowAdvancedFilters(false)}>
								Apply Filters
							</IonButton>
						</div>
					</div>
				</IonContent>
			</IonPopover>

			{/* Active filters display */}
			{hasActiveFilters() && (
				<div className="active-filters" style={{ marginTop: "8px" }}>
					{filters.searchTerm && (
						<IonChip color="primary">
							<IonLabel>Search: {filters.searchTerm}</IonLabel>
							<IonIcon icon={closeOutline} onClick={() => onFiltersChange({ searchTerm: "" })} />
						</IonChip>
					)}
					{filters.priority && (
						<IonChip color="secondary">
							<IonLabel>Priority: {filters.priority}</IonLabel>
							<IonIcon icon={closeOutline} onClick={() => onFiltersChange({ priority: undefined })} />
						</IonChip>
					)}
					{filters.assignee && (
						<IonChip color="tertiary">
							<IonLabel>Assignee: {filters.assignee}</IonLabel>
							<IonIcon icon={closeOutline} onClick={() => onFiltersChange({ assignee: undefined })} />
						</IonChip>
					)}
				</div>
			)}
		</div>
	);
};

export default FilterBar;
