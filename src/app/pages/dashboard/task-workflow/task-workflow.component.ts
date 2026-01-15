import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';

type Priority = 'Low' | 'Medium' | 'High';
type Status = 'To Do' | 'In Progress' | 'Completed';

type Task = {
  id: string;
  title: string;
  assignedTo?: string | null;
  priority: Priority;
  status: Status;
  dueDate?: Date | null;
  project?: string | null;
};

@Component({
  selector: 'app-task-workflow',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DropdownModule,
    CalendarModule,
    InputTextModule,
    TagModule,
  ],
  templateUrl: './task-workflow.component.html',
})
export class TaskWorkflowComponent {
  priorities = [
    { label: 'Low', value: 'Low' },
    { label: 'Medium', value: 'Medium' },
    { label: 'High', value: 'High' },
  ];

  statuses = [
    { label: 'To Do', value: 'To Do' },
    { label: 'In Progress', value: 'In Progress' },
    { label: 'Completed', value: 'Completed' },
  ];

  team = ['John Doe', 'Sarah Lee', 'Aisha Khan', 'Michael'];

  tasks: Task[] = [];
  editingTaskId: string | null = null;

  taskForm!: FormGroup; // ✅ FIXED

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      assignedTo: ['', Validators.required],
      priority: ['Medium', Validators.required],
      status: ['To Do', Validators.required],
      dueDate: [null],
      project: ['', Validators.required],
    });

    this.tasks = [
      {
        id: this.genId(),
        title: 'Campaign Setup — Client A',
        assignedTo: 'John Doe',
        priority: 'High',
        status: 'In Progress',
        dueDate: new Date(),
        project: 'Client A — Q4 Launch',
      },
    ];
  }

  addTask() {
    if (this.taskForm.invalid) return;
    const payload: Task = {
      id: this.genId(),
      ...this.taskForm.value,
    };
    this.tasks = [payload, ...this.tasks];
    this.taskForm.reset({ priority: 'Medium', status: 'To Do', assignedTo: '', project: '', dueDate: null });
  }

  startEdit(task: Task) {
    this.editingTaskId = task.id;
    this.taskForm.setValue({
      title: task.title,
      assignedTo: task.assignedTo || '',
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate || null,
      project: task.project || '',
    });
  }

  saveEdit() {
    if (!this.editingTaskId || this.taskForm.invalid) return;
    const index = this.tasks.findIndex((t) => t.id === this.editingTaskId);
    this.tasks[index] = { id: this.editingTaskId, ...this.taskForm.value };
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.taskForm.reset({ priority: 'Medium', status: 'To Do', assignedTo: '', project: '', dueDate: null });
  }

  removeTask(task: Task) {
    if (!confirm(`Delete task "${task.title}"?`)) return;
    this.tasks = this.tasks.filter((t) => t.id !== task.id);
  }

  private genId() {
    return Math.random().toString(36).slice(2, 9);
  }
}
