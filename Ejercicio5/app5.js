document.addEventListener('DOMContentLoaded', () => {
  const dropzones = document.querySelectorAll('.dropzone');
  let dragged = null;

  function attachDragHandlers(task) {
    task.addEventListener('dragstart', (e) => {
      dragged = task;
      task.classList.add('dragging');
      e.dataTransfer.setData('text/plain', task.dataset.id || task.textContent);
      e.dataTransfer.effectAllowed = 'move';
    });
    task.addEventListener('dragend', () => {
      task.classList.remove('dragging');
      dragged = null;
    });
  }

  document.querySelectorAll('.task').forEach(attachDragHandlers);

  dropzones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      zone.classList.add('drag-over');

    });

    zone.addEventListener('dragleave', () => {
      zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');

      if (!dragged) return;
      zone.appendChild(dragged);
      dragged.classList.remove('dragging');
      dragged = null;
    });
  });

  const addBtn = document.getElementById('add-task-btn');
  const newText = document.getElementById('new-task-text');
  const newColumn = document.getElementById('new-task-column');

  function uid() {
    return 't_' + Date.now().toString(36) + Math.floor(Math.random()*1000).toString(36);
  }

  addBtn.addEventListener('click', () => {
    const text = newText.value.trim();
    if (!text) {
      alert('Escribe el texto de la tarea');
      return;
    }
    const col = newColumn.value;
    const zone = document.getElementById(col);
    if (!zone) return;

    const task = document.createElement('div');
    task.className = 'task';
    task.draggable = true;
    const id = uid();
    task.dataset.id = id;
    task.textContent = text;

    attachDragHandlers(task);

    zone.appendChild(task);
    newText.value = '';
  });

  document.addEventListener('dblclick', (e) => {
    const t = e.target;
    if (t.classList && t.classList.contains('task')) {
      if (confirm('Eliminar tarea: "' + t.textContent + '" ?')) {
        t.remove();
      }
    }
  });
});
