
  // File input display
  document.getElementById('resume').addEventListener('change', function(e) {
    const fileName = e.target.files.length > 0 ? e.target.files[0].name : 'No file chosen';
    document.getElementById('file-name').textContent = fileName;
  });

  // Form submission handling
  document.getElementById('mainForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Basic validation
    const age = document.getElementById('age').value;
    if (age && (age < 18 || age > 100)) {
      alert('Please enter a valid age between 18 and 100');
      return;
    }
    
    // In a real application, you would submit the form data to a server here
    alert('Form submitted successfully! In a real application, this data would be sent to a server.');
    
    // For demo purposes, we'll just log the form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    console.log('Form data:', data);
  });

  // Reset form handling
  document.querySelector('.reset-btn').addEventListener('click', function() {
    document.getElementById('file-name').textContent = 'No file chosen';
  });

  // Add some interactivity to inputs
  const inputs = document.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    // Add focus class on focus
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    // Remove focus class on blur
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });
