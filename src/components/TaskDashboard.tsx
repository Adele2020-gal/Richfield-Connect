import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Task } from '../types';
import { Plus, ListCheck, Trash2, CalendarCheck, Clock, CheckCircle2, Circle, AlertCircle, FileText, BarChart3, Filter, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function TaskDashboard() {
  const { state, addTask, toggleTaskStatus, deleteTask } = useApp();
  const { tasks } = state;

  // Track create task form values
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Technology 512');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [dueDate, setDueDate] = useState('');
  const [formError, setFormError] = useState('');

  // Track dashboard filter states
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'in_progress' | 'complete'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  // Calendar toggle states
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [currentCalDate, setCurrentCalDate] = useState(new Date());
  const [selectedCalDateStr, setSelectedCalDateStr] = useState<string | null>(null);

  const categories = [
    'Web Technology 512',
    'Information Systems 511',
    'Software Engineering 512',
    'Database Systems 512',
    'Business Management 511',
    'General Study'
  ];

  // Calendar calculations
  const currYear = currentCalDate.getFullYear();
  const currMonth = currentCalDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentCalDate(new Date(currYear, currMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentCalDate(new Date(currYear, currMonth + 1, 1));
  };

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysInMonth = new Date(currYear, currMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currYear, currMonth, 1).getDay();
  const prevDaysInMonth = new Date(currYear, currMonth, 0).getDate();

  const calendarCells: { dayNum: number; dateStr: string; isCurrentMonth: boolean }[] = [];

  // Fill prev month days offsets
  for (let s = firstDayIndex - 1; s >= 0; s--) {
    const prevDayNum = prevDaysInMonth - s;
    const prevMonthIdx = currMonth === 0 ? 11 : currMonth - 1;
    const prevYearVal = currMonth === 0 ? currYear - 1 : currYear;
    const mStr = String(prevMonthIdx + 1).padStart(2, '0');
    const dStr = String(prevDayNum).padStart(2, '0');
    calendarCells.push({
      dayNum: prevDayNum,
      dateStr: `${prevYearVal}-${mStr}-${dStr}`,
      isCurrentMonth: false,
    });
  }

  // Fill current month days
  for (let i = 1; i <= daysInMonth; i++) {
    const mStr = String(currMonth + 1).padStart(2, '0');
    const dStr = String(i).padStart(2, '0');
    calendarCells.push({
      dayNum: i,
      dateStr: `${currYear}-${mStr}-${dStr}`,
      isCurrentMonth: true,
    });
  }

  // Fill next month days offsets
  const remainingCells = 42 - calendarCells.length;
  for (let i = 1; i <= remainingCells; i++) {
    const nextMonthIdx = currMonth === 11 ? 0 : currMonth + 1;
    const nextYearVal = currMonth === 11 ? currYear + 1 : currYear;
    const mStr = String(nextMonthIdx + 1).padStart(2, '0');
    const dStr = String(i).padStart(2, '0');
    calendarCells.push({
      dayNum: i,
      dateStr: `${nextYearVal}-${mStr}-${dStr}`,
      isCurrentMonth: false,
    });
  }

  // Submit and validate new task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setFormError('Task title is required.');
      return;
    }
    if (!dueDate) {
      setFormError('Please select a due date.');
      return;
    }

    addTask({
      title: title.trim(),
      category,
      status: 'todo',
      priority,
      dueDate,
    });

    // Reset inputs
    setTitle('');
    setDueDate('');
    setFormError('');
  };

  // Compute stats dynamically
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'complete').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in_progress').length;
  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const percentCompleted = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Filter tasks arrays
  const filteredTasks = tasks.filter((task) => {
    const statusMatch = statusFilter === 'all' || task.status === statusFilter;
    const priorityMatch = priorityFilter === 'all' || task.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

  return (
    <div className="space-y-8 text-left animate-fade-in" id="task-planning-dashboard">
      
      {/* KPIs Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Complete Rate */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completion Rate</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900">{percentCompleted}%</span>
              <span className="text-xs text-slate-500 font-bold">({completedCount}/{totalCount})</span>
            </div>
            {/* Minimal Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2.5 overflow-hidden">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${percentCompleted}%` }}
              />
            </div>
          </div>
        </div>

        {/* KPI 2: Needs Action (Todo) */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-slate-100/90 text-slate-600">
            <ListCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To Do Tasks</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">{todoCount}</p>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Pending student action</p>
          </div>
        </div>

        {/* KPI 3: In Progress */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-600">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">In Progress</p>
            <p className="text-3xl font-extrabold text-[#d97706] mt-1">{inProgressCount}</p>
            <p className="text-[10px] text-amber-700/80 font-semibold uppercase tracking-wider mt-1">Actively being completed</p>
          </div>
        </div>

        {/* KPI 4: Absolute Completed */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fully Finished</p>
            <p className="text-3xl font-extrabold text-emerald-700 mt-1">{completedCount}</p>
            <p className="text-[10px] text-emerald-650 font-semibold uppercase tracking-wider mt-1">Ready for PDF submission</p>
          </div>
        </div>

      </div>

      {/* Main Layout Area: Left side add, Right side list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ADD TASK CONTROLS (col-span-4) */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center space-x-2">
            <CalendarCheck className="h-5 w-5 text-indigo-600" />
            <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-tight">Schedule New Task</h3>
          </div>

          <form onSubmit={handleAddTask} className="space-y-4">
            
            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Task Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (e.target.value.trim()) setFormError('');
                }}
                placeholder="E.g., Design ProfilePreview component"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50 focus:outline-none transition-all font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Subject/Category */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Subject Module</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50 focus:outline-none transition-all font-semibold text-slate-800"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority and Due Date */}
            <div className="grid grid-cols-2 gap-3">
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50 focus:outline-none transition-all font-semibold text-slate-800"
                >
                  <option value="low">🟡 Low</option>
                  <option value="medium">🟠 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Due Date *</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => {
                    setDueDate(e.target.value);
                    if (e.target.value) setFormError('');
                  }}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50 focus:outline-none transition-all font-semibold text-slate-800"
                />
              </div>

            </div>

            {/* Inline validation feedback */}
            {formError && (
              <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                <AlertCircle className="h-4 w-4" />
                <span>{formError}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-97 duration-100 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>ADD TO STUDY SCHEDULE</span>
            </button>

          </form>
        </div>

        {/* STUDY LIST & INTERACTIVE FILTERS (col-span-8) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-3.5">
            
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3.5 text-slate-800">
              <div className="flex items-center space-x-2">
                <Filter className="h-4.5 w-4.5 text-indigo-600" />
                <span className="font-extrabold text-xs uppercase tracking-wider">Task Views</span>
              </div>

              {/* View Selector Tab Row */}
              <div className="bg-slate-100 p-1 rounded-xl flex space-x-0.5 border border-slate-200/70 shadow-3xs select-none">
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-550 hover:text-slate-900 bg-transparent'
                  }`}
                >
                  List View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'calendar'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-550 hover:text-slate-900 bg-transparent'
                  }`}
                >
                  Calendar View
                </button>
              </div>
            </div>

            {/* Filters selectors */}
            <div className="flex flex-wrap items-center gap-3.5">
              
              {/* Status Filter */}
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded-lg text-[11px] font-bold outline-none text-slate-700 focus:border-indigo-605 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="all">All Status</option>
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="complete">Complete</option>
                </select>
              </div>

              {/* Priority Filter */}
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Priority:</span>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded-lg text-[11px] font-bold outline-none text-slate-700 focus:border-indigo-605 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="all">All Priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

            </div>
          </div>

          {viewMode === 'list' ? (
            /* Tasks Stack cards */
            <div className="space-y-3">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => {
                  
                  // Color codes
                  const getPriorityBadgeStyle = (p: string) => {
                    if (p === 'high') return 'bg-rose-50 text-rose-700 border-rose-200';
                    if (p === 'medium') return 'bg-amber-50 text-amber-700 border-amber-200';
                    return 'bg-slate-50 text-slate-600 border-slate-200';
                  };

                  const isComplete = task.status === 'complete';

                  return (
                    <div
                      key={task.id}
                      className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 ${
                        isComplete
                          ? 'border-slate-200/60 opacity-70 bg-slate-50/50'
                          : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      {/* Checkbox item & Text title details */}
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        
                        {/* Checkbox Trigger toggles between complete / todo */}
                        <button
                          onClick={() => toggleTaskStatus(task.id, isComplete ? 'todo' : 'complete')}
                          className="text-slate-450 hover:text-indigo-600 transition-colors mt-0.5 shrink-0 cursor-pointer bg-transparent border-none"
                          title={isComplete ? "Mark incomplete" : "Mark fully completed"}
                        >
                          {isComplete ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 fill-emerald-50" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>

                        <div className="space-y-1 min-w-0">
                          <p
                            className={`text-sm font-bold truncate leading-tight ${
                              isComplete ? 'line-through text-slate-400' : 'text-slate-900'
                            }`}
                          >
                            {task.title}
                          </p>
                          
                          <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-[11px] text-slate-400 items-center">
                            <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md font-sans truncate">
                              {task.category}
                            </span>
                            <span className="flex items-center gap-1 shrink-0 font-mono font-medium">
                              <Clock className="h-3 w-3 text-slate-400" />
                              <span>Expires: {task.dueDate}</span>
                            </span>
                          </div>
                        </div>

                      </div>

                      {/* Status Toggle control + Priority Pills + Trash */}
                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 border-t sm:border-t-0 border-slate-100 pt-2.5 sm:pt-0">
                        
                        {/* Priority pill */}
                        <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getPriorityBadgeStyle(task.priority)}`}>
                          {task.priority} Priority
                        </span>

                        {/* Status select dropdown */}
                        <select
                          value={task.status}
                          onChange={(e) => toggleTaskStatus(task.id, e.target.value as any)}
                          className={`text-[10px] font-bold px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer focus:outline-none ${
                            isComplete ? 'text-emerald-700 bg-emerald-50/50 border-emerald-200' : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <option value="todo">To Do</option>
                          <option value="in_progress">In Progress</option>
                          <option value="complete">Complete</option>
                        </select>

                        {/* Delete button */}
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer bg-transparent border-none"
                          title="Delete Task"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                      </div>

                    </div>
                  );
                })
              ) : (
                <div className="bg-white px-6 py-12 rounded-3xl border border-slate-200 text-center border-dashed text-slate-400 space-y-2">
                  <FileText className="h-10 w-10 mx-auto text-slate-300" />
                  <p className="text-sm font-semibold">No Scheduled Tasks Match the Filter</p>
                  <p className="text-xs">Adjust your status or priority settings to browse other study targets.</p>
                </div>
              )}
            </div>
          ) : (
            /* Calendar Month Grid */
            <div className="space-y-4 animate-fade-in" id="academic-deadlines-calendar">
              <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                
                {/* Month navigation header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4.5 w-4.5 text-indigo-600" />
                    <h3 className="font-extrabold text-xs text-slate-900 uppercase tracking-widest leading-none">
                      {MONTH_NAMES[currMonth]} {currYear}
                    </h3>
                  </div>
                  
                  <div className="flex space-x-1.5">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1.5 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-xl text-slate-500 transition-all cursor-pointer"
                      title="Previous Month"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentCalDate(new Date());
                        const todayStr = new Date().toISOString().split('T')[0];
                        setSelectedCalDateStr(todayStr);
                      }}
                      className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-xl text-[10px] font-bold text-slate-500 transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-xl text-slate-500 transition-all cursor-pointer"
                      title="Next Month"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Day Labels Row */}
                <div className="grid grid-cols-7 gap-1 text-center font-bold text-[10px] text-slate-400 uppercase tracking-widest py-1">
                  {DAYS_OF_WEEK.map((day) => (
                    <div key={day} className="py-1">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Monthly Grid Blocks */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarCells.map((cell, idx) => {
                    const dayTasks = filteredTasks.filter((t) => t.dueDate === cell.dateStr);
                    const isSelected = selectedCalDateStr === cell.dateStr;
                    
                    // Check if cell represents today's absolute date
                    const todayStr = new Date().toISOString().split('T')[0];
                    const isToday = cell.dateStr === todayStr;

                    return (
                      <button
                        key={`${cell.dateStr}-${idx}`}
                        type="button"
                        onClick={() => setSelectedCalDateStr(cell.dateStr)}
                        className={`min-h-[72px] p-2 rounded-xl text-left border flex flex-col justify-between transition-all duration-150 relative cursor-pointer outline-none group text-xs ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/20 shadow-xs ring-2 ring-indigo-100/50'
                            : isToday
                            ? 'border-indigo-200 bg-indigo-50/10'
                            : cell.isCurrentMonth
                            ? 'border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50/30'
                            : 'border-slate-100 bg-slate-50/10 text-slate-350 hover:bg-slate-50/30'
                        }`}
                      >
                        {/* Day indicator number */}
                        <div className="flex items-center justify-between w-full">
                          <span
                            className={`font-black text-xs h-5.5 w-5.5 rounded-full flex items-center justify-center ${
                              isToday
                                ? 'bg-indigo-600 text-white shadow-xs'
                                : cell.isCurrentMonth
                                ? 'text-slate-800'
                                : 'text-slate-400'
                            }`}
                          >
                            {cell.dayNum}
                          </span>
                          
                          {/* Task count dot indicator */}
                          {dayTasks.length > 0 && (
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse shrink-0" />
                          )}
                        </div>

                        {/* Direct Inline Tasks preview slots inside the day squares */}
                        <div className="space-y-0.5 mt-2.5 w-full hidden md:block max-h-[36px] overflow-hidden">
                          {dayTasks.slice(0, 2).map((task) => {
                            const isTaskComplete = task.status === 'complete';
                            const colorClass = isTaskComplete 
                              ? 'bg-emerald-600' 
                              : task.priority === 'high' 
                              ? 'bg-rose-500' 
                              : task.priority === 'medium' 
                              ? 'bg-amber-500' 
                              : 'bg-slate-500';

                            return (
                              <div
                                key={task.id}
                                className={`text-[9px] font-black text-white px-1.5 py-0.5 rounded-md truncate leading-none ${colorClass} shadow-3xs`}
                              >
                                <span>{task.title}</span>
                              </div>
                            );
                          })}
                          {dayTasks.length > 2 && (
                            <div className="text-[8px] text-indigo-700 font-extrabold text-center uppercase tracking-wide leading-none mt-0.5">
                              + {dayTasks.length - 2} More
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

              </div>

              {/* Day selection tasks panel */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                {selectedCalDateStr ? (
                  <>
                    {(() => {
                      const dayTasks = tasks.filter((t) => t.dueDate === selectedCalDateStr);
                      const displayDate = new Date(selectedCalDateStr + 'T00:00:00').toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      });

                      return (
                        <div className="space-y-4" id={`cal-date-${selectedCalDateStr}`}>
                          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                            <div>
                              <p className="text-[9px] font-extrabold text-indigo-600 uppercase tracking-widest leading-none">Selected Deadline Date</p>
                              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide mt-1">{displayDate}</h4>
                            </div>
                            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-extrabold px-2 py-0.5 rounded-full">
                              {dayTasks.length} {dayTasks.length === 1 ? 'Task' : 'Tasks'}
                            </span>
                          </div>

                          {dayTasks.length > 0 ? (
                            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                              {dayTasks.map((task) => {
                                const isComplete = task.status === 'complete';
                                return (
                                  <div
                                    key={task.id}
                                    className="p-3 rounded-xl border border-slate-250/50 bg-slate-50/20 hover:bg-slate-50 flex items-center justify-between gap-3 text-xs"
                                  >
                                    <div className="flex items-center space-x-2.5 min-w-0">
                                      <button
                                        onClick={() => toggleTaskStatus(task.id, isComplete ? 'todo' : 'complete')}
                                        className="text-slate-400 hover:text-indigo-600 transition-colors shrink-0 cursor-pointer bg-transparent border-none"
                                      >
                                        {isComplete ? (
                                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 fill-emerald-50" />
                                        ) : (
                                          <Circle className="h-4.5 w-4.5" />
                                        )}
                                      </button>
                                      <span className={`font-bold truncate leading-tight ${isComplete ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                                        {task.title}
                                      </span>
                                    </div>
                                    <div className="flex items-center space-x-2 shrink-0">
                                      <span className={`text-[8px] font-black uppercase tracking-wide px-1.5 py-0.5 rounded ${
                                        task.priority === 'high' ? 'bg-rose-50 text-rose-700 border border-rose-200' : task.priority === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-550 border border-slate-200'
                                      }`}>
                                        {task.priority}
                                      </span>
                                      <button
                                        onClick={() => deleteTask(task.id)}
                                        className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition-colors cursor-pointer bg-transparent border-none"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="py-8 text-center text-xs text-slate-400 font-semibold border border-dashed border-slate-200 rounded-xl">
                              No study tasks scheduled for this deadline date.
                            </div>
                          )}

                          {/* Quick inline insert tool */}
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => {
                                setDueDate(selectedCalDateStr);
                                const firstInput = document.querySelector('input[placeholder*="Design"]') as HTMLInputElement;
                                if (firstInput) {
                                  firstInput.focus();
                                  firstInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }
                              }}
                              className="text-[11px] text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100/50 w-full justify-center py-2.5 rounded-xl transition-all cursor-pointer border border-indigo-100 border-dashed"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add New Task For {displayDate}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })()}
                  </>
                ) : (
                  <div className="py-6 text-center text-slate-400 text-xs font-semibold flex flex-col items-center gap-1.5">
                    <Calendar className="h-8 w-8 text-slate-300" />
                    <p>Select a date from the calendar month grid above to inspect scheduled deadlines and details.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
