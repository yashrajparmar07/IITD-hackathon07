// Application data
const appData = {
    phq9Questions: [
        "Little interest or pleasure in doing things",
        "Feeling down, depressed, or hopeless", 
        "Trouble falling or staying asleep, or sleeping too much",
        "Feeling tired or having little energy",
        "Poor appetite or overeating",
        "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
        "Trouble concentrating on things, such as reading the newspaper or watching television",
        "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
        "Thoughts that you would be better off dead, or of hurting yourself"
    ],
    answerOptions: [
        {"text": "Not at all", "value": 0},
        {"text": "Several days", "value": 1},
        {"text": "More than half the days", "value": 2},
        {"text": "Nearly every day", "value": 3}
    ],
    severityLevels: {
        "minimal": {"range": "1-4", "description": "Minimal depression", "color": "#7ED321"},
        "mild": {"range": "5-9", "description": "Mild depression", "color": "#F5A623"},
        "moderate": {"range": "10-14", "description": "Moderate depression", "color": "#F5A623"},
        "moderatelySevere": {"range": "15-19", "description": "Moderately severe depression", "color": "#D0021B"},
        "severe": {"range": "20-27", "description": "Severe depression", "color": "#D0021B"}
    }
};

// Global variables
let currentQuestionIndex = 0;
let assessmentAnswers = [];
let currentAudioType = null;
let isPlaying = false;
let sessionTimer = null;
let sessionStartTime = null;

// Page management
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active');
        
        // Initialize page-specific functionality
        if (pageId === 'assessment') {
            initializeAssessment();
        }
    }
}

// Assessment functionality
function initializeAssessment() {
    currentQuestionIndex = 0;
    assessmentAnswers = [];
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
}

function displayQuestion() {
    const questionText = document.getElementById('questionText');
    const answerOptions = document.getElementById('answerOptions');
    
    if (questionText && answerOptions) {
        questionText.textContent = appData.phq9Questions[currentQuestionIndex];
        
        // Clear previous options
        answerOptions.innerHTML = '';
        
        // Create new options
        appData.answerOptions.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'answer-option';
            
            const isSelected = assessmentAnswers[currentQuestionIndex] === option.value;
            if (isSelected) {
                optionDiv.classList.add('selected');
            }
            
            const radioId = `q${currentQuestionIndex}_option${index}`;
            
            optionDiv.innerHTML = `
                <input type="radio" id="${radioId}" name="question${currentQuestionIndex}" value="${option.value}" ${isSelected ? 'checked' : ''}>
                <span>${option.text}</span>
            `;
            
            optionDiv.addEventListener('click', (e) => {
                e.preventDefault();
                selectAnswer(option.value, optionDiv);
            });
            
            answerOptions.appendChild(optionDiv);
        });
    }
}

function selectAnswer(value, optionElement) {
    // Remove selected class from all options in this question
    const currentOptions = document.querySelectorAll('#answerOptions .answer-option');
    currentOptions.forEach(option => {
        option.classList.remove('selected');
        const radio = option.querySelector('input[type="radio"]');
        if (radio) radio.checked = false;
    });
    
    // Add selected class to clicked option
    optionElement.classList.add('selected');
    
    // Update radio button
    const radio = optionElement.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
    
    // Store answer
    assessmentAnswers[currentQuestionIndex] = value;
    
    // Enable next button
    updateNavigationButtons();
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill && progressText) {
        const progress = ((currentQuestionIndex + 1) / appData.phq9Questions.length) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = `Question ${currentQuestionIndex + 1} of ${appData.phq9Questions.length}`;
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn && nextBtn) {
        prevBtn.disabled = currentQuestionIndex === 0;
        
        const hasAnswer = assessmentAnswers[currentQuestionIndex] !== undefined;
        nextBtn.disabled = !hasAnswer;
        
        // Update next button text for last question
        if (currentQuestionIndex === appData.phq9Questions.length - 1) {
            nextBtn.textContent = 'View Results';
        } else {
            nextBtn.textContent = 'Next';
        }
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateProgress();
        updateNavigationButtons();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < appData.phq9Questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        updateProgress();
        updateNavigationButtons();
    } else {
        // Assessment complete, show results
        calculateAndShowResults();
    }
}

function calculateAndShowResults() {
    const totalScore = assessmentAnswers.reduce((sum, answer) => sum + answer, 0);
    const severity = getSeverityLevel(totalScore);
    
    // Update results page
    const totalScoreElement = document.getElementById('totalScore');
    const severityLevelElement = document.getElementById('severityLevel');
    const scoreRangeElement = document.getElementById('scoreRange');
    
    if (totalScoreElement && severityLevelElement && scoreRangeElement) {
        totalScoreElement.textContent = totalScore;
        severityLevelElement.textContent = severity.description;
        scoreRangeElement.textContent = `Score range: ${severity.range}`;
        severityLevelElement.style.color = severity.color;
    }
    
    // Generate recommendations
    generateRecommendations(totalScore);
    
    // Show results page
    showPage('results');
}

function getSeverityLevel(score) {
    if (score >= 20) return appData.severityLevels.severe;
    if (score >= 15) return appData.severityLevels.moderatelySevere;
    if (score >= 10) return appData.severityLevels.moderate;
    if (score >= 5) return appData.severityLevels.mild;
    return appData.severityLevels.minimal;
}

function generateRecommendations(score) {
    const recommendationsGrid = document.getElementById('recommendationsGrid');
    if (!recommendationsGrid) return;
    
    recommendationsGrid.innerHTML = '';
    
    let recommendations = [];
    
    if (score >= 20) {
        // Severe depression
        recommendations = [
            {
                title: "Immediate Professional Help",
                description: "Contact a mental health professional or crisis hotline immediately. Consider inpatient treatment if necessary."
            },
            {
                title: "Crisis Support Resources",
                description: "Access 24/7 hotlines and emergency services. Your safety is the top priority."
            },
            {
                title: "Therapist Finder",
                description: "Connect with licensed psychiatrists and therapists who specialize in severe depression treatment."
            }
        ];
    } else if (score >= 15) {
        // Moderately severe depression
        recommendations = [
            {
                title: "Professional Counseling",
                description: "Schedule an appointment with a therapist or counselor to discuss treatment options."
            },
            {
                title: "Medical Evaluation",
                description: "Consider speaking with your doctor about medication options and comprehensive treatment plans."
            },
            {
                title: "Support Groups",
                description: "Join depression support groups to connect with others who understand your experience."
            }
        ];
    } else if (score >= 10) {
        // Moderate depression
        recommendations = [
            {
                title: "Therapy Sessions",
                description: "Regular therapy sessions can help you develop coping strategies and work through challenges."
            },
            {
                title: "Community Activities",
                description: "Engage in local meetups, fitness classes, or creative workshops to build social connections."
            },
            {
                title: "Audio Therapy",
                description: "Try our binaural beats audio therapy for relaxation and mood enhancement."
            }
        ];
    } else if (score >= 5) {
        // Mild depression
        recommendations = [
            {
                title: "Self-Care Practices",
                description: "Develop healthy routines including regular exercise, good sleep hygiene, and mindfulness."
            },
            {
                title: "Social Connection",
                description: "Maintain relationships and consider joining community activities or hobby groups."
            },
            {
                title: "Wellness Resources",
                description: "Explore meditation apps, journaling, and stress management techniques."
            }
        ];
    } else {
        // Minimal depression
        recommendations = [
            {
                title: "Wellness Maintenance",
                description: "Continue your current healthy habits and stay aware of your mental health."
            },
            {
                title: "Preventive Care",
                description: "Regular check-ins with yourself and maintaining work-life balance are key."
            },
            {
                title: "Community Engagement",
                description: "Stay socially connected through activities, volunteering, or community events."
            }
        ];
    }
    
    recommendations.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'recommendation-card card';
        card.innerHTML = `
            <div class="card__body">
                <h4>${rec.title}</h4>
                <p>${rec.description}</p>
            </div>
        `;
        recommendationsGrid.appendChild(card);
    });
}

// Audio therapy functionality
function playBeat(type) {
    currentAudioType = type;
    isPlaying = true;
    
    // Show player controls
    const playerControls = document.getElementById('playerControls');
    const nowPlayingText = document.getElementById('nowPlayingText');
    const playPauseBtn = document.getElementById('playPauseBtn');
    
    if (playerControls && nowPlayingText && playPauseBtn) {
        playerControls.classList.remove('hidden');
        playerControls.style.display = 'block';
        nowPlayingText.textContent = `Now Playing: ${type} Waves`;
        playPauseBtn.textContent = '⏸ Pause';
        
        // Start session timer
        startSessionTimer();
    }
    
    // Highlight active beat card and remove highlights from others
    const beatCards = document.querySelectorAll('.beat-card');
    beatCards.forEach(card => {
        card.classList.remove('active');
        if (card.dataset.type === type) {
            card.classList.add('active');
        }
    });
}

function togglePlayPause() {
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (!playPauseBtn) return;
    
    isPlaying = !isPlaying;
    
    if (isPlaying) {
        playPauseBtn.textContent = '⏸ Pause';
        if (!sessionStartTime) {
            startSessionTimer();
        }
    } else {
        playPauseBtn.textContent = '▶ Play';
    }
}

function stopAudio() {
    isPlaying = false;
    currentAudioType = null;
    
    // Hide player controls
    const playerControls = document.getElementById('playerControls');
    if (playerControls) {
        playerControls.classList.add('hidden');
        playerControls.style.display = 'none';
    }
    
    // Stop timer
    stopSessionTimer();
    
    // Remove highlights from beat cards
    const beatCards = document.querySelectorAll('.beat-card');
    beatCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Reset session time display
    const sessionTime = document.getElementById('sessionTime');
    if (sessionTime) {
        sessionTime.textContent = '00:00';
    }
    
    sessionStartTime = null;
}

function startSessionTimer() {
    if (sessionTimer) {
        clearInterval(sessionTimer);
    }
    
    if (!sessionStartTime) {
        sessionStartTime = Date.now();
    }
    
    sessionTimer = setInterval(() => {
        if (isPlaying && sessionStartTime) {
            const elapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            
            const sessionTime = document.getElementById('sessionTime');
            if (sessionTime) {
                sessionTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }
    }, 1000);
}

function stopSessionTimer() {
    if (sessionTimer) {
        clearInterval(sessionTimer);
        sessionTimer = null;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    showPage('home');
    
    // Ensure player controls are hidden initially
    const playerControls = document.getElementById('playerControls');
    if (playerControls) {
        playerControls.classList.add('hidden');
        playerControls.style.display = 'none';
    }
    
    // Add event listeners for search functionality
    const searchButton = document.querySelector('.search-section .btn--primary');
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const searchInput = document.querySelector('.search-section input');
            const location = searchInput ? searchInput.value.trim() : '';
            if (location) {
                alert(`Searching for mental health activities in "${location}". In a real app, this would show filtered results.`);
            } else {
                alert('Please enter a location to search for activities.');
            }
        });
    }
    
    // Add event listeners for community activity buttons
    const activityButtons = document.querySelectorAll('.activity-card .btn');
    activityButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const activityName = this.closest('.activity-card').querySelector('h4').textContent;
            alert(`Registration for "${activityName}" would open a booking system in a real application.`);
        });
    });
    
    // Add event listeners for resource buttons
    const resourceButtons = document.querySelectorAll('.resource-card .btn');
    resourceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const resourceName = this.closest('.resource-card').querySelector('h4').textContent;
            if (resourceName.includes('Therapist')) {
                alert('This would connect to a therapist directory service with filters for location, specialty, and insurance.');
            } else if (resourceName.includes('Safety')) {
                alert('This would open an interactive safety planning tool to help create a personalized crisis plan.');
            }
        });
    });
    
    // Add event listeners for contact form
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message. In a real application, this would be sent to our support team.');
        });
    }
    
    // Add event listeners for crisis hotline buttons
    const hotlineButtons = document.querySelectorAll('.hotline-card .btn');
    hotlineButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't prevent default for tel: and sms: links
            const hotlineName = this.closest('.hotline-card').querySelector('h4').textContent;
            console.log(`Connecting to ${hotlineName}`);
        });
    });
});

// Handle page visibility changes to pause audio when tab is hidden
document.addEventListener('visibilitychange', function() {
    if (document.hidden && isPlaying) {
        // Pause audio when tab becomes hidden
        togglePlayPause();
    }
});

// Cleanup function for when leaving the page
window.addEventListener('beforeunload', function() {
    if (sessionTimer) {
        clearInterval(sessionTimer);
    }
});