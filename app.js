// Tender CRM Application JavaScript

// Application State
let currentUser = null;
let projects = [];
let users = [];
let stages = [];
let activities = [];
let uploadedFiles = [];

// Initialize application data
function initializeData() {
    users = [
        {"id": "1", "name": "Sarah Mitchell", "email": "sarah.mitchell@company.com", "role": "Admin", "avatar": "SM"},
        {"id": "2", "name": "John Chen", "email": "john.chen@company.com", "role": "Factory", "avatar": "JC"},
        {"id": "3", "name": "Maria Rodriguez", "email": "maria.rodriguez@company.com", "role": "Admin", "avatar": "MR"}
    ];

    stages = [
        {"id": "intake", "name": "Admin Intake", "allowedRoles": ["Admin"]},
        {"id": "costing", "name": "Costing", "allowedRoles": ["Admin", "Factory"]},
        {"id": "completed", "name": "Completed", "allowedRoles": ["Admin", "Factory"]}
    ];

    projects = [
        {
            "id": "1",
            "name": "City Hall Renovation",
            "authority": "Metro City Council",
            "endDate": "2025-09-15",
            "description": "Complete renovation of the main city hall building including HVAC, electrical, and interior updates.",
            "currentStage": "intake",
            "createdBy": "1",
            "createdAt": "2025-08-01T09:00:00Z",
            "files": [
                {"id": "f1", "name": "architectural_plans.pdf", "size": "2.4 MB", "uploadedBy": "1", "uploadedAt": "2025-08-01T09:30:00Z"},
                {"id": "f2", "name": "requirements_doc.docx", "size": "856 KB", "uploadedBy": "1", "uploadedAt": "2025-08-01T10:15:00Z"}
            ],
            "costingFiles": []
        },
        {
            "id": "2", 
            "name": "Bridge Infrastructure Project",
            "authority": "State Transportation Dept",
            "endDate": "2025-10-22",
            "description": "Design and construction of a new pedestrian bridge over Highway 101.",
            "currentStage": "costing",
            "createdBy": "3",
            "createdAt": "2025-07-28T14:20:00Z",
            "files": [
                {"id": "f3", "name": "site_survey.pdf", "size": "1.8 MB", "uploadedBy": "3", "uploadedAt": "2025-07-28T15:00:00Z"}
            ],
            "costingFiles": [
                {"id": "cf1", "name": "material_costs.xlsx", "size": "245 KB", "uploadedBy": "2", "uploadedAt": "2025-08-10T11:30:00Z"}
            ]
        },
        {
            "id": "3",
            "name": "School Solar Installation",
            "authority": "Riverside School District",
            "endDate": "2025-08-30",
            "description": "Installation of solar panels and battery storage system for elementary school campus.",
            "currentStage": "costing",
            "createdBy": "1",
            "createdAt": "2025-07-15T10:45:00Z",
            "files": [
                {"id": "f4", "name": "energy_audit.pdf", "size": "1.2 MB", "uploadedBy": "1", "uploadedAt": "2025-07-15T11:00:00Z"},
                {"id": "f5", "name": "roof_assessment.jpg", "size": "3.1 MB", "uploadedBy": "1", "uploadedAt": "2025-07-16T09:15:00Z"}
            ],
            "costingFiles": []
        },
        {
            "id": "4",
            "name": "Park Playground Equipment",
            "authority": "Parks & Recreation Dept",
            "endDate": "2025-11-05",
            "description": "Supply and installation of new playground equipment for Riverside Community Park.",
            "currentStage": "completed",
            "createdBy": "3",
            "createdAt": "2025-06-20T08:30:00Z",
            "files": [
                {"id": "f6", "name": "equipment_specs.pdf", "size": "1.7 MB", "uploadedBy": "3", "uploadedAt": "2025-06-20T09:00:00Z"}
            ],
            "costingFiles": [
                {"id": "cf2", "name": "final_quote.pdf", "size": "389 KB", "uploadedBy": "2", "uploadedAt": "2025-07-05T16:20:00Z"}
            ]
        },
        {
            "id": "5",
            "name": "Library IT Upgrade",
            "authority": "County Library System",
            "endDate": "2025-09-08",
            "description": "Modernization of IT infrastructure including new computers, network equipment, and software systems.",
            "currentStage": "intake",
            "createdBy": "1",
            "createdAt": "2025-08-12T13:15:00Z",
            "files": [
                {"id": "f7", "name": "current_inventory.xlsx", "size": "567 KB", "uploadedBy": "1", "uploadedAt": "2025-08-12T13:45:00Z"}
            ],
            "costingFiles": []
        }
    ];

    activities = [
        {"id": "a1", "projectId": "1", "userId": "1", "action": "Created project", "timestamp": "2025-08-01T09:00:00Z", "details": "New project created: City Hall Renovation"},
        {"id": "a2", "projectId": "1", "userId": "1", "action": "Uploaded file", "timestamp": "2025-08-01T09:30:00Z", "details": "Uploaded architectural_plans.pdf"},
        {"id": "a3", "projectId": "2", "userId": "3", "action": "Moved to Costing", "timestamp": "2025-08-05T10:15:00Z", "details": "Project moved from Admin Intake to Costing stage"},
        {"id": "a4", "projectId": "2", "userId": "2", "action": "Uploaded costing file", "timestamp": "2025-08-10T11:30:00Z", "details": "Uploaded material_costs.xlsx"},
        {"id": "a5", "projectId": "4", "userId": "2", "action": "Project completed", "timestamp": "2025-08-15T14:45:00Z", "details": "Project marked as completed"},
        {"id": "a6", "projectId": "5", "userId": "1", "action": "Created project", "timestamp": "2025-08-12T13:15:00Z", "details": "New project created: Library IT Upgrade"}
    ];
}

// Utility Functions
function getUserById(userId) {
    return users.find(user => user.id === userId);
}

function getProjectById(projectId) {
    return projects.find(project => project.id === projectId);
}

function getStageById(stageId) {
    return stages.find(stage => stage.id === stageId);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

function isDateOverdue(endDate) {
    const today = new Date();
    const projectEndDate = new Date(endDate);
    return projectEndDate < today;
}

function isDateSoon(endDate) {
    const today = new Date();
    const projectEndDate = new Date(endDate);
    const diffTime = projectEndDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays > 0;
}

function canUserAccessStage(stageId) {
    const stage = getStageById(stageId);
    return stage && stage.allowedRoles.includes(currentUser.role);
}

// Authentication Functions
function loginUser(userId) {
    currentUser = getUserById(userId);
    updateUserInterface();
    showMainApp();
}

function logoutUser() {
    currentUser = null;
    showLoginScreen();
}

function updateUserInterface() {
    if (!currentUser) return;
    
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role;
    document.getElementById('userAvatar').textContent = currentUser.avatar;
    
    // Show/hide create project button based on role
    const createBtn = document.getElementById('createProjectBtn');
    if (currentUser.role === 'Admin') {
        createBtn.classList.remove('hidden');
    } else {
        createBtn.classList.add('hidden');
    }
}

function showLoginScreen() {
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('mainApp').classList.add('hidden');
}

function showMainApp() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    renderKanbanBoard();
}

// Kanban Board Functions
function renderKanbanBoard() {
    const container = document.getElementById('kanbanContainer');
    container.innerHTML = '';
    
    // Filter stages based on user role
    const allowedStages = stages.filter(stage => canUserAccessStage(stage.id));
    
    allowedStages.forEach(stage => {
        const stageElement = createStageElement(stage);
        container.appendChild(stageElement);
    });
    
    updateProjectCount();
}

function createStageElement(stage) {
    const stageProjects = getProjectsByStage(stage.id);
    
    const stageDiv = document.createElement('div');
    stageDiv.className = `kanban-stage stage-${stage.id}`;
    stageDiv.setAttribute('data-stage-id', stage.id);
    
    stageDiv.innerHTML = `
        <div class="stage-header">
            <h3 class="stage-title">${stage.name}</h3>
            <div class="stage-count">${stageProjects.length} project${stageProjects.length !== 1 ? 's' : ''}</div>
        </div>
        <div class="stage-content" data-stage-id="${stage.id}">
            ${stageProjects.length === 0 ? 
                `<div class="stage-empty">
                    <i class="fas fa-folder-open"></i>
                    <p>No projects in this stage</p>
                </div>` : 
                stageProjects.map(project => createProjectCard(project)).join('')
            }
        </div>
    `;
    
    // Add drag and drop event listeners
    const stageContent = stageDiv.querySelector('.stage-content');
    stageContent.addEventListener('dragover', handleDragOver);
    stageContent.addEventListener('drop', handleDrop);
    stageContent.addEventListener('dragenter', handleDragEnter);
    stageContent.addEventListener('dragleave', handleDragLeave);
    
    return stageDiv;
}

function getProjectsByStage(stageId) {
    const stageProjects = projects.filter(project => project.currentStage === stageId);
    return sortProjects(stageProjects);
}

function sortProjects(projectList) {
    const sortValue = document.getElementById('sortSelect').value;
    const [field, order] = sortValue.split('-');
    
    return [...projectList].sort((a, b) => {
        let valueA, valueB;
        
        if (field === 'endDate') {
            valueA = new Date(a.endDate);
            valueB = new Date(b.endDate);
        } else if (field === 'name') {
            valueA = a.name.toLowerCase();
            valueB = b.name.toLowerCase();
        }
        
        if (order === 'asc') {
            return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
        } else {
            return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
        }
    });
}

function createProjectCard(project) {
    const creator = getUserById(project.createdBy);
    const isOverdue = isDateOverdue(project.endDate);
    const isSoon = isDateSoon(project.endDate);
    
    let dateClass = '';
    if (isOverdue) dateClass = 'end-date-overdue';
    else if (isSoon) dateClass = 'end-date-soon';
    
    return `
        <div class="project-card" 
             draggable="true" 
             data-project-id="${project.id}"
             tabindex="0">
            <div class="card-header">
                <h4 class="card-title">${project.name}</h4>
                <div class="card-menu">
                    <button class="card-menu-btn" onclick="openProjectDetails('${project.id}')">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
            </div>
            <div class="card-end-date ${dateClass}">
                <i class="fas fa-calendar"></i>
                <span>${formatDate(project.endDate)}</span>
            </div>
            <div class="card-footer">
                <div class="card-authority">${project.authority || 'No authority specified'}</div>
                <div class="card-creator">
                    <div class="creator-avatar">${creator ? creator.avatar : '??'}</div>
                </div>
            </div>
        </div>
    `;
}

function updateProjectCount() {
    const visibleProjects = projects.filter(project => canUserAccessStage(project.currentStage));
    document.getElementById('projectCount').textContent = 
        `${visibleProjects.length} project${visibleProjects.length !== 1 ? 's' : ''}`;
}

// Drag and Drop Functions
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.projectId);
    e.target.classList.add('dragging');
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    e.preventDefault();
    if (e.target.classList.contains('stage-content')) {
        e.target.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    if (e.target.classList.contains('stage-content')) {
        e.target.classList.remove('drag-over');
    }
}

function handleDrop(e) {
    e.preventDefault();
    e.target.classList.remove('drag-over');
    
    const projectId = e.dataTransfer.getData('text/plain');
    const newStageId = e.target.dataset.stageId;
    
    if (projectId && newStageId) {
        moveProject(projectId, newStageId);
    }
}

function moveProject(projectId, newStageId) {
    const project = getProjectById(projectId);
    const newStage = getStageById(newStageId);
    
    if (!project || !newStage) return;
    
    // Check if user can access the new stage
    if (!canUserAccessStage(newStageId)) {
        alert('You do not have permission to move projects to this stage.');
        return;
    }
    
    const oldStageId = project.currentStage;
    project.currentStage = newStageId;
    
    // Add activity
    addActivity(projectId, `Moved to ${newStage.name}`, 
        `Project moved from ${getStageById(oldStageId).name} to ${newStage.name} stage`);
    
    // Check if moved to completed stage for confetti
    if (newStageId === 'completed') {
        showConfetti();
    }
    
    renderKanbanBoard();
}

// Project Details Functions
function openProjectDetails(projectId) {
    const project = getProjectById(projectId);
    if (!project) return;
    
    const drawer = document.getElementById('projectDrawer');
    const overlay = document.getElementById('overlay');
    
    // Populate project details
    document.getElementById('drawerTitle').textContent = project.name;
    document.getElementById('projectName').textContent = project.name;
    document.getElementById('projectAuthority').textContent = project.authority || 'Not specified';
    document.getElementById('projectEndDate').textContent = formatDate(project.endDate);
    document.getElementById('projectStage').textContent = getStageById(project.currentStage).name;
    document.getElementById('projectCreatedBy').textContent = getUserById(project.createdBy).name;
    document.getElementById('projectCreatedAt').textContent = formatDateTime(project.createdAt);
    document.getElementById('projectDescription').textContent = project.description || 'No description provided';
    
    // Populate files
    renderProjectFiles(project);
    renderCostingFiles(project);
    renderActivityHistory(project.id);
    
    // Show drawer
    drawer.classList.add('open');
    overlay.classList.remove('hidden');
    drawer.dataset.projectId = projectId;
}

function closeProjectDetails() {
    const drawer = document.getElementById('projectDrawer');
    const overlay = document.getElementById('overlay');
    
    drawer.classList.remove('open');
    overlay.classList.add('hidden');
    delete drawer.dataset.projectId;
}

function renderProjectFiles(project) {
    const container = document.getElementById('projectFiles');
    
    if (project.files.length === 0) {
        container.innerHTML = '<p class="text-center" style="color: var(--color-text-secondary);">No files uploaded</p>';
        return;
    }
    
    container.innerHTML = project.files.map(file => {
        const uploader = getUserById(file.uploadedBy);
        return `
            <div class="file-item">
                <div class="file-icon">
                    <i class="fas fa-file-${getFileIcon(file.name)}"></i>
                </div>
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-meta">${file.size} • Uploaded by ${uploader ? uploader.name : 'Unknown'} • ${formatDateTime(file.uploadedAt)}</div>
                </div>
                <div class="file-actions">
                    <button class="file-action-btn" onclick="downloadFile('${file.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderCostingFiles(project) {
    const container = document.getElementById('costingFiles');
    
    if (project.costingFiles.length === 0) {
        container.innerHTML = '<p class="text-center" style="color: var(--color-text-secondary);">No costing files uploaded</p>';
        return;
    }
    
    container.innerHTML = project.costingFiles.map(file => {
        const uploader = getUserById(file.uploadedBy);
        return `
            <div class="file-item">
                <div class="file-icon">
                    <i class="fas fa-file-${getFileIcon(file.name)}"></i>
                </div>
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-meta">${file.size} • Uploaded by ${uploader ? uploader.name : 'Unknown'} • ${formatDateTime(file.uploadedAt)}</div>
                </div>
                <div class="file-actions">
                    <button class="file-action-btn" onclick="downloadFile('${file.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderActivityHistory(projectId) {
    const container = document.getElementById('activityList');
    const projectActivities = activities.filter(activity => activity.projectId === projectId)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (projectActivities.length === 0) {
        container.innerHTML = '<p class="text-center" style="color: var(--color-text-secondary);">No activity recorded</p>';
        return;
    }
    
    container.innerHTML = projectActivities.map(activity => {
        const user = getUserById(activity.userId);
        return `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-${getActivityIcon(activity.action)}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-action">${user ? user.name : 'Unknown'} ${activity.action.toLowerCase()}</div>
                    <div class="activity-details">${activity.details}</div>
                    <div class="activity-time">${formatDateTime(activity.timestamp)}</div>
                </div>
            </div>
        `;
    }).join('');
}

function getFileIcon(fileName) {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
        case 'pdf': return 'pdf';
        case 'doc':
        case 'docx': return 'word';
        case 'xls':
        case 'xlsx': return 'excel';
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'gif': return 'image';
        default: return 'alt';
    }
}

function getActivityIcon(action) {
    if (action.includes('Created')) return 'plus-circle';
    if (action.includes('Moved')) return 'arrow-right';
    if (action.includes('Uploaded')) return 'upload';
    if (action.includes('completed')) return 'check-circle';
    return 'info-circle';
}

function downloadFile(fileId) {
    // Simulate file download
    alert('File download started (simulated)');
}

// Project Creation Functions
function openCreateProjectModal() {
    const modal = document.getElementById('createProjectModal');
    const overlay = document.getElementById('overlay');
    
    // Reset form
    document.getElementById('createProjectForm').reset();
    document.getElementById('uploadedFiles').innerHTML = '';
    uploadedFiles = [];
    
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
}

function closeCreateProjectModal() {
    const modal = document.getElementById('createProjectModal');
    const overlay = document.getElementById('overlay');
    
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

function createProject(formData) {
    const newProject = {
        id: generateId(),
        name: formData.name,
        authority: formData.authority,
        endDate: formData.endDate,
        description: formData.description,
        currentStage: 'intake',
        createdBy: currentUser.id,
        createdAt: new Date().toISOString(),
        files: [...uploadedFiles],
        costingFiles: []
    };
    
    projects.push(newProject);
    
    // Add activity
    addActivity(newProject.id, 'Created project', `New project created: ${newProject.name}`);
    
    renderKanbanBoard();
    closeCreateProjectModal();
}

// File Upload Functions
function handleFileUpload(files, projectId = null, isCosting = false) {
    Array.from(files).forEach(file => {
        const fileObj = {
            id: generateId(),
            name: file.name,
            size: formatFileSize(file.size),
            uploadedBy: currentUser.id,
            uploadedAt: new Date().toISOString()
        };
        
        if (projectId) {
            const project = getProjectById(projectId);
            if (project) {
                if (isCosting) {
                    project.costingFiles.push(fileObj);
                    addActivity(projectId, 'Uploaded costing file', `Uploaded ${file.name}`);
                } else {
                    project.files.push(fileObj);
                    addActivity(projectId, 'Uploaded file', `Uploaded ${file.name}`);
                }
                renderProjectFiles(project);
                renderCostingFiles(project);
            }
        } else {
            uploadedFiles.push(fileObj);
            renderUploadedFiles();
        }
    });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function renderUploadedFiles() {
    const container = document.getElementById('uploadedFiles');
    
    container.innerHTML = uploadedFiles.map((file, index) => `
        <div class="uploaded-file">
            <div class="uploaded-file-info">
                <i class="fas fa-file-${getFileIcon(file.name)}"></i>
                <span>${file.name} (${file.size})</span>
            </div>
            <button class="uploaded-file-remove" onclick="removeUploadedFile(${index})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function removeUploadedFile(index) {
    uploadedFiles.splice(index, 1);
    renderUploadedFiles();
}

// Activity Functions
function addActivity(projectId, action, details) {
    const activity = {
        id: generateId(),
        projectId: projectId,
        userId: currentUser.id,
        action: action,
        timestamp: new Date().toISOString(),
        details: details
    };
    
    activities.push(activity);
}

// Confetti Animation
function showConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    
    // Login event listeners
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = this.dataset.user;
            loginUser(userId);
        });
    });
    
    // Logout event listener
    document.getElementById('logoutBtn').addEventListener('click', logoutUser);
    
    // Create project event listeners
    document.getElementById('createProjectBtn').addEventListener('click', openCreateProjectModal);
    document.getElementById('closeModal').addEventListener('click', closeCreateProjectModal);
    document.getElementById('cancelProject').addEventListener('click', closeCreateProjectModal);
    
    // Project creation form
    document.getElementById('createProjectForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = {
            name: document.getElementById('newProjectName').value,
            authority: document.getElementById('newProjectAuthority').value,
            endDate: document.getElementById('newProjectEndDate').value,
            description: document.getElementById('newProjectDescription').value
        };
        createProject(formData);
    });
    
    // Drawer event listeners
    document.getElementById('closeDrawer').addEventListener('click', closeProjectDetails);
    document.getElementById('overlay').addEventListener('click', function() {
        closeProjectDetails();
        closeCreateProjectModal();
    });
    
    // Sort event listener
    document.getElementById('sortSelect').addEventListener('change', renderKanbanBoard);
    
    // File upload event listeners
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('projectFileInput');
    
    fileUploadArea.addEventListener('click', () => fileInput.click());
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('drag-over');
    });
    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('drag-over');
    });
    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('drag-over');
        handleFileUpload(e.dataTransfer.files);
    });
    fileInput.addEventListener('change', (e) => {
        handleFileUpload(e.target.files);
    });
    
    // Costing file upload
    const costingUploadArea = document.getElementById('costingUploadArea');
    const costingFileInput = document.getElementById('costingFileInput');
    
    costingUploadArea.addEventListener('click', () => {
        if (currentUser.role === 'Factory' || currentUser.role === 'Admin') {
            costingFileInput.click();
        }
    });
    costingUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        costingUploadArea.classList.add('drag-over');
    });
    costingUploadArea.addEventListener('dragleave', () => {
        costingUploadArea.classList.remove('drag-over');
    });
    costingUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        costingUploadArea.classList.remove('drag-over');
        const drawer = document.getElementById('projectDrawer');
        const projectId = drawer.dataset.projectId;
        if (projectId) {
            handleFileUpload(e.dataTransfer.files, projectId, true);
        }
    });
    costingFileInput.addEventListener('change', (e) => {
        const drawer = document.getElementById('projectDrawer');
        const projectId = drawer.dataset.projectId;
        if (projectId) {
            handleFileUpload(e.target.files, projectId, true);
        }
    });
    
    // Drag and drop for project cards
    document.addEventListener('dragstart', function(e) {
        if (e.target.classList.contains('project-card')) {
            handleDragStart(e);
        }
    });
    
    document.addEventListener('dragend', function(e) {
        if (e.target.classList.contains('project-card')) {
            handleDragEnd(e);
        }
    });
    
    // Keyboard event listeners
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProjectDetails();
            closeCreateProjectModal();
        }
        
        if (e.key === 'Enter' && e.target.classList.contains('project-card')) {
            openProjectDetails(e.target.dataset.projectId);
        }
    });
    
    // Project card click event listener
    document.addEventListener('click', function(e) {
        const projectCard = e.target.closest('.project-card');
        if (projectCard && !e.target.closest('.card-menu')) {
            openProjectDetails(projectCard.dataset.projectId);
        }
    });
});

// Global function for template usage
window.openProjectDetails = openProjectDetails;