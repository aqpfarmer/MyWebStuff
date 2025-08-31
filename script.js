// script.js
// Add your custom JavaScript here

// Example: Smooth scroll for navbar links

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.navbar a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add event listener to the submit button
    var submitBtn = document.querySelector('input[type="submit"]');
    var statusDiv = document.getElementById('status');
    if (submitBtn && statusDiv) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            statusDiv.textContent = 'Form submitted!';
        });
    }

    // Filter feature for Projects
    var projectsSection = document.getElementById('projects');
    if (projectsSection) {
        var filterInput = document.createElement('input');
        filterInput.type = 'text';
        filterInput.placeholder = 'Filter projects...';
        filterInput.style.marginBottom = '10px';
        projectsSection.parentNode.insertBefore(filterInput, projectsSection.nextSibling);

        filterInput.addEventListener('input', function() {
                var filter = filterInput.value.toLowerCase();
                var ul = projectsSection.parentNode.querySelector('ul');
                if (ul) {
                    Array.from(ul.children).forEach(function(li) {
                        if (filter && !li.textContent.toLowerCase().includes(filter)) {
                            li.style.display = 'none';
                        } else if (filter && li.textContent.toLowerCase().includes(filter)) {
                            li.style.display = '';
                        } else {
                            li.style.display = '';
                        }
                    });
                }
        });
    }

    // Filter feature for Skills
    var skillsSection = document.getElementById('skills');
    if (skillsSection) {
        var skillsFilterInput = document.createElement('input');
        skillsFilterInput.type = 'text';
        skillsFilterInput.placeholder = 'Filter skills...';
        skillsFilterInput.style.marginBottom = '10px';
        skillsSection.parentNode.insertBefore(skillsFilterInput, skillsSection.nextSibling);

        skillsFilterInput.addEventListener('input', function() {
                var filter = skillsFilterInput.value.toLowerCase();
                var ul = skillsSection.parentNode.querySelector('ul');
                if (ul) {
                    Array.from(ul.children).forEach(function(li) {
                        if (filter && !li.textContent.toLowerCase().includes(filter)) {
                            li.style.display = 'none';
                        } else if (filter && li.textContent.toLowerCase().includes(filter)) {
                            li.style.display = '';
                        } else {
                            li.style.display = '';
                        }
                    });
                }
        });
    }
});
