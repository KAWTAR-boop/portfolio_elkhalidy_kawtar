const tasks = document.querySelectorAll('.task');

tasks.forEach(task => {

  const checkbox = task.querySelector('input[type="checkbox"]');

  checkbox.addEventListener('change', () => {

    if (checkbox.checked) {
      task.classList.add('completed');
    } else {
      task.classList.remove('completed');
    }

  });

});

