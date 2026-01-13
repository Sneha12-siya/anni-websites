// Basic functionality to make the website work
document.addEventListener('DOMContentLoaded', function() {
    console.log('Anniversary website loaded!');
    
    // Celebration button
    const celebrationBtn = document.getElementById('celebration-btn');
    if (celebrationBtn) {
        celebrationBtn.addEventListener('click', function() {
            alert('🎉 Celebrating 6 months of love! 🎉');
            // You can add confetti animation here later
        });
    }
    
    // Memory button
    const memoryBtn = document.getElementById('memory-btn');
    if (memoryBtn) {
        memoryBtn.addEventListener('click', function() {
            const memories = [
                "Our first conversation on July 22, 2025",
                "When we first said 'I love you'",
                "Meeting in person for the first time",
                "All the laughs we've shared",
                "The way you make me feel special"
            ];
            const randomMemory = memories[Math.floor(Math.random() * memories.length)];
            alert(`💭 Memory: ${randomMemory}`);
        });
    }
    
    // Dates button
    const datesBtn = document.getElementById('dates-btn');
    if (datesBtn) {
        datesBtn.addEventListener('click', function() {
            alert("📅 Our Important Dates:\n\n• First Talk: July 22, 2025\n• First Meet: December 17, 2025\n• First 'I Love You': September 1, 2025\n• Confession: September 7, 2025\n• 6 Months: January 22, 2026");
        });
    }
    
    // Timeline buttons
    document.querySelectorAll('.timeline-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering parent click
            const card = this.closest('.timeline-item');
            const title = card.querySelector('.timeline-title').textContent;
            alert(`Sharing: ${title}`);
        });
    });
    
    // Calculate days buttons
    document.querySelectorAll('.calc-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.calc-card');
            const dateText = card.querySelector('.calc-date').textContent;
            const resultDiv = card.querySelector('.calc-result');
            resultDiv.innerHTML = `<i class="fas fa-calculator"></i> Calculating...`;
            
            setTimeout(() => {
                // For demo, using random days
                const daysAgo = Math.floor(Math.random() * 200) + 150;
                resultDiv.innerHTML = `${daysAgo} days ago`;
            }, 500);
        });
    });
    
    // Update today's date
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('today-date').textContent = today.toLocaleDateString('en-US', options);
    
    // Update counters
    function updateCounters() {
        // Days since July 22, 2025 (for demo - you'd calculate actual days)
        const daysTogether = 180; // Example: 6 months = ~180 days
        const hoursTogether = daysTogether * 24;
        const minutesTogether = hoursTogether * 60;
        const secondsTogether = minutesTogether * 60;
        
        document.getElementById('days-together').textContent = daysTogether.toLocaleString();
        document.getElementById('hours-together').textContent = hoursTogether.toLocaleString();
        document.getElementById('minutes-together').textContent = minutesTogether.toLocaleString();
        document.getElementById('seconds-together').textContent = secondsTogether.toLocaleString();
        
        // Update other counters
        document.getElementById('first-talk-days').textContent = `${daysTogether} days ago`;
        document.getElementById('first-meet-days').textContent = `${Math.floor(daysTogether * 0.8)} days ago`;
        document.getElementById('first-love-days').textContent = `${Math.floor(daysTogether * 0.9)} days ago`;
        document.getElementById('confession-days').textContent = `${Math.floor(daysTogether * 0.85)} days ago`;
        
        // Countdown to 1 year
        const daysToYear = 365 - daysTogether;
        document.getElementById('year-countdown').textContent = `${daysToYear} days to go!`;
    }
    
    updateCounters();
    
    // Add memory to jar
    window.addMemoryToJar = function() {
        const dateInput = document.getElementById('memory-date');
        const textInput = document.getElementById('memory-text');
        
        if (!dateInput.value || !textInput.value) {
            alert('Please fill in both date and memory!');
            return;
        }
        
        const jar = document.getElementById('memories-inside');
        const memoryNote = document.createElement('div');
        memoryNote.className = 'memory-note';
        memoryNote.textContent = `${dateInput.value}: ${textInput.value.substring(0, 30)}...`;
        
        // Random position
        const left = Math.random() * 70 + 5;
        const top = Math.random() * 70 + 5;
        memoryNote.style.left = `${left}%`;
        memoryNote.style.top = `${top}%`;
        
        jar.appendChild(memoryNote);
        
        // Update count
        const statNumber = document.querySelector('.stat-number');
        const currentCount = parseInt(statNumber.textContent);
        statNumber.textContent = currentCount + 1;
        
        // Clear inputs
        dateInput.value = '';
        textInput.value = '';
        
        alert('Memory added to jar! 🫙');
    };
    
    // Show date details
    window.showDateDetails = function(index) {
        const dates = [
            "July 22, 2025 - Our first conversation",
            "December 17, 2025 - First time we met in person",
            "September 1, 2025 - First 'I love you'",
            "September 7, 2025 - When we made it official",
            "Today - 6 months together!"
        ];
        
        const titles = [
            "First Conversation 💬",
            "First Meet 👫",
            "First 'I Love You' 💕",
            "Official Confession 💌",
            "6 Months Together 🎉"
        ];
        
        const modal = document.getElementById('date-modal');
        document.getElementById('modal-date').textContent = dates[index - 1];
        document.getElementById('modal-title').textContent = titles[index - 1];
        document.getElementById('modal-details').innerHTML = `
            <p>This was a very special moment in our relationship.</p>
            <p>I'll always remember how happy I felt that day.</p>
            <p>Every day with you since then has been amazing.</p>
        `;
        modal.style.display = 'block';
    };
    
    // Close modal
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            document.getElementById('date-modal').style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('date-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Footer buttons
    document.getElementById('print-timeline').addEventListener('click', function() {
        window.print();
    });
    
    document.getElementById('save-memories').addEventListener('click', function() {
        alert('Memories saved! 💾');
    });
    
    document.getElementById('share-anniversary').addEventListener('click', function() {
        alert('Share feature would open here! 📱');
    });
    
    // Other functions
    window.shareMemory = function(type) {
        alert(`Sharing ${type} memory with the world! 🌍`);
    };
    
    window.celebrateConfession = function() {
        alert('🎊 Celebrating when we made it official!');
    };
    
    window.calculateDays = function(date) {
        alert(`Calculating days since ${date}...`);
    };
    
    window.addToCalendar = function() {
        alert('Added to calendar! 📅');
    };
    
    window.setReminder = function() {
        alert('Reminder set! 🔔');
    };
    
    window.shareDate = function() {
        alert('Sharing this special date! 📤');
    };
    
    window.addToFavorites = function() {
        alert('Added to favorites! ⭐');
    };
});

// Confetti function (simple version)
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';
    
    const confetti = [];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 10 + 5,
            d: Math.random() * 5 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`,
            tilt: Math.random() * 10 - 10
        });
    }
    
    let animationId;
    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach(c => {
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.fillStyle = c.color;
            ctx.fill();
            
            c.y += c.d;
            c.x += Math.sin(c.y * 0.01);
            c.tilt += 0.1;
            
            if (c.y > canvas.height) {
                c.y = -20;
                c.x = Math.random() * canvas.width;
            }
        });
        
        animationId = requestAnimationFrame(drawConfetti);
    }
    
    drawConfetti();
    
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        canvas.style.display = 'none';
    }, 3000);
}