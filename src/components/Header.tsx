import React from "react";
import { IonHeader, IonToolbar, IonTitle, IonButton, IonIcon, IonAvatar, IonChip, IonSearchbar } from "@ionic/react";
import { lockClosedOutline, chevronDownOutline, personAddOutline, funnelOutline, downloadOutline } from "ionicons/icons";

const Header: React.FC = () => {
	const teamMembers = [
		{ id: 1, name: "John Doe", avatar: "https://i.pravatar.cc/40?img=1" },
		{ id: 2, name: "Jane Smith", avatar: "https://i.pravatar.cc/40?img=2" },
		{ id: 3, name: "Mike Johnson", avatar: "https://i.pravatar.cc/40?img=3" },
		{ id: 4, name: "Sarah Wilson", avatar: "https://i.pravatar.cc/40?img=4" },
		{ id: 5, name: "Alex Brown", avatar: "https://i.pravatar.cc/40?img=5" },
	];

	return (
		<IonHeader className="project-header">
			<IonToolbar>
				<div className="header-content">
					{/* Left Section - Project Info */}
					<div className="project-info">
						<IonIcon icon={lockClosedOutline} className="project-icon" />
						<IonTitle className="project-title">Adhivasindo</IonTitle>
						<IonIcon icon={chevronDownOutline} className="dropdown-icon" />
					</div>

					{/* Team Members */}
					<div className="team-members">
						{teamMembers.slice(0, 4).map((member) => (
							<IonAvatar key={member.id} className="member-avatar">
								<img src={member.avatar} alt={member.name} />
							</IonAvatar>
						))}
						<IonChip color="medium" className="more-members">
							+2
						</IonChip>
					</div>

					{/* Invite Button */}
					<IonButton fill="outline" color="primary" className="invite-button">
						<IonIcon icon={personAddOutline} slot="start" />
						Invite
					</IonButton>

					{/* Center Section - Controls */}
					<div className="header-controls">
						<IonButton fill="clear" color="medium" className="control-button">
							<IonIcon icon={funnelOutline} slot="start" />
							Filter
						</IonButton>
						<IonButton fill="clear" color="medium" className="control-button">
							<IonIcon icon={downloadOutline} slot="start" />
							Export/Import
						</IonButton>
					</div>

					{/* Right Section - Search */}
					<div className="search-section">
						<IonSearchbar placeholder="Search Tasks" className="header-search" showClearButton="focus" />
					</div>
				</div>
			</IonToolbar>
		</IonHeader>
	);
};

export default Header;
