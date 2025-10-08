import React, { useState } from "react";
import { IonHeader, IonToolbar, IonTitle, IonButton, IonIcon, IonAvatar, IonChip, IonSearchbar, IonPopover, IonContent, IonList, IonItem, IonLabel, IonSelect, IonSelectOption } from "@ionic/react";
import { lockClosedOutline, chevronDownOutline, personAddOutline, funnelOutline, downloadOutline } from "ionicons/icons";
import { useTaskStore } from "../store/taskStore";

const Header: React.FC = () => {
	const { filters, setFilters, clearFilters } = useTaskStore();
	const [showProjectMenu, setShowProjectMenu] = useState(false);
	const [showFilterMenu, setShowFilterMenu] = useState(false);
	const [showExportMenu, setShowExportMenu] = useState(false);
	const [showInviteMenu, setShowInviteMenu] = useState(false);
	const [searchTerm, setSearchTerm] = useState("");
	const [inviteEmail, setInviteEmail] = useState("");

	const teamMembers = [
		{ id: 1, name: "John Doe", avatar: "https://i.pravatar.cc/40?img=1" },
		{ id: 2, name: "Jane Smith", avatar: "https://i.pravatar.cc/40?img=2" },
		{ id: 3, name: "Mike Johnson", avatar: "https://i.pravatar.cc/40?img=3" },
		{ id: 4, name: "Sarah Wilson", avatar: "https://i.pravatar.cc/40?img=4" },
		{ id: 5, name: "Alex Brown", avatar: "https://i.pravatar.cc/40?img=5" },
	];

	const handleSearchChange = (event: CustomEvent) => {
		const value = event.detail.value || "";
		setSearchTerm(value);
		setFilters({ searchTerm: value });
	};

	const handleFilterChange = (name: string, value: any) => {
		setFilters({ [name]: value });
	};

	const handleExport = () => {
		const data = {
			tasks: useTaskStore.getState().tasks,
			columns: useTaskStore.getState().columns,
			exportedAt: new Date().toISOString()
		};
		
		const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `task-management-export-${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = (e) => {
				try {
					const data = JSON.parse(e.target?.result as string);
					if (data.tasks && data.columns) {
						useTaskStore.getState().setTasks(data.tasks);
						useTaskStore.getState().setColumns(data.columns);
						alert('Data imported successfully!');
					}
				} catch (error) {
					alert('Invalid file format!');
				}
			};
			reader.readAsText(file);
		}
	};

	const handleInvite = () => {
		if (inviteEmail) {
			// Simulate sending invite
			alert(`Invitation sent to ${inviteEmail}`);
			setInviteEmail("");
			setShowInviteMenu(false);
		}
	};

	return (
		<IonHeader className="project-header">
			<IonToolbar>
				<div className="header-content">
					{/* Left Section - Project Info */}
					<div className="project-info">
						<IonIcon icon={lockClosedOutline} className="project-icon" />
						<IonTitle className="project-title">Adhivasindo</IonTitle>
						<IonButton 
							fill="clear" 
							className="project-dropdown"
							id="project-menu-trigger"
						>
							<IonIcon icon={chevronDownOutline} className="dropdown-icon" />
						</IonButton>
					</div>

					{/* Team Members */}
					<div className="team-members">
						{teamMembers.slice(0, 4).map((member) => (
							<IonAvatar key={member.id} className="member-avatar">
								<img src={member.avatar} alt={member.name} />
							</IonAvatar>
						))}
						<IonChip color="primary" className="more-members">
							+2
						</IonChip>
					</div>

					{/* Invite Button */}
					<IonButton 
						fill="outline" 
						color="primary" 
						className="invite-button"
						id="invite-menu-trigger"
					>
						<IonIcon icon={personAddOutline} slot="start" />
						Invite
					</IonButton>

					{/* Center Section - Controls */}
					<div className="header-controls">
						<IonButton 
							fill="clear" 
							color="medium" 
							className="control-button"
							id="filter-menu-trigger"
						>
							<IonIcon icon={funnelOutline} slot="start" />
							Filter
						</IonButton>
						<IonButton 
							fill="clear" 
							color="medium" 
							className="control-button"
							id="export-menu-trigger"
						>
							<IonIcon icon={downloadOutline} slot="start" />
							Export / Import
						</IonButton>
					</div>

					{/* Right Section - Search */}
					<div className="search-section">
						<IonSearchbar 
							placeholder="Search Tasks" 
							className="header-search" 
							showClearButton="focus"
							value={searchTerm}
							onIonInput={handleSearchChange}
						/>
					</div>
				</div>
			</IonToolbar>

			{/* Project Menu Popover */}
			<IonPopover trigger="project-menu-trigger" isOpen={showProjectMenu} onDidDismiss={() => setShowProjectMenu(false)}>
				<IonContent>
					<IonList>
						<IonItem button>
							<IonLabel>Switch Project</IonLabel>
						</IonItem>
						<IonItem button>
							<IonLabel>Project Settings</IonLabel>
						</IonItem>
						<IonItem button>
							<IonLabel>Archive Project</IonLabel>
						</IonItem>
					</IonList>
				</IonContent>
			</IonPopover>

			{/* Filter Menu Popover */}
			<IonPopover trigger="filter-menu-trigger" isOpen={showFilterMenu} onDidDismiss={() => setShowFilterMenu(false)}>
				<IonContent>
					<div style={{ padding: "16px" }}>
						<h3>Filter Tasks</h3>
						<IonItem>
							<IonLabel position="stacked">Priority</IonLabel>
							<IonSelect 
								value={filters.priority || ""} 
								onIonChange={(e) => handleFilterChange('priority', e.detail.value)}
								placeholder="All Priorities"
							>
								<IonSelectOption value="">All Priorities</IonSelectOption>
								<IonSelectOption value="urgent">Urgent</IonSelectOption>
								<IonSelectOption value="high">High</IonSelectOption>
								<IonSelectOption value="medium">Medium</IonSelectOption>
								<IonSelectOption value="low">Low</IonSelectOption>
							</IonSelect>
						</IonItem>
						<IonItem>
							<IonLabel position="stacked">Assignee</IonLabel>
							<IonSelect 
								value={filters.assignee || ""} 
								onIonChange={(e) => handleFilterChange('assignee', e.detail.value)}
								placeholder="All Assignees"
							>
								<IonSelectOption value="">All Assignees</IonSelectOption>
								{teamMembers.map(member => (
									<IonSelectOption key={member.id} value={member.name}>{member.name}</IonSelectOption>
								))}
							</IonSelect>
						</IonItem>
						<div style={{ marginTop: "16px" }}>
							<IonButton expand="block" onClick={() => setShowFilterMenu(false)}>
								Apply Filters
							</IonButton>
							<IonButton expand="block" fill="clear" onClick={() => { clearFilters(); setShowFilterMenu(false); }}>
								Clear All
							</IonButton>
						</div>
					</div>
				</IonContent>
			</IonPopover>

			{/* Export/Import Menu Popover */}
			<IonPopover trigger="export-menu-trigger" isOpen={showExportMenu} onDidDismiss={() => setShowExportMenu(false)}>
				<IonContent>
					<IonList>
						<IonItem button onClick={handleExport}>
							<IonIcon icon={downloadOutline} slot="start" />
							<IonLabel>Export Data</IonLabel>
						</IonItem>
						<IonItem button onClick={() => document.getElementById('import-file')?.click()}>
							<IonLabel>Import Data</IonLabel>
							<input 
								type="file" 
								id="import-file" 
								accept=".json" 
								onChange={handleImport}
								style={{ display: 'none' }}
							/>
						</IonItem>
					</IonList>
				</IonContent>
			</IonPopover>

			{/* Invite Menu Popover */}
			<IonPopover trigger="invite-menu-trigger" isOpen={showInviteMenu} onDidDismiss={() => setShowInviteMenu(false)}>
				<IonContent>
					<div style={{ padding: "16px" }}>
						<h3>Invite Team Member</h3>
						<IonItem>
							<IonLabel position="stacked">Email Address</IonLabel>
							<input 
								type="email" 
								placeholder="Enter email address"
								value={inviteEmail}
								onChange={(e) => setInviteEmail(e.target.value)}
								style={{ 
									width: '100%', 
									padding: '8px', 
									border: '1px solid #e5e7eb', 
									borderRadius: '4px',
									marginTop: '8px'
								}}
							/>
						</IonItem>
						<div style={{ marginTop: "16px" }}>
							<IonButton expand="block" onClick={handleInvite} disabled={!inviteEmail}>
								Send Invitation
							</IonButton>
						</div>
					</div>
				</IonContent>
			</IonPopover>
		</IonHeader>
	);
};

export default Header;
