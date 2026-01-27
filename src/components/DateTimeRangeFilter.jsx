import React, { useState, useEffect } from 'react';
import { useFilters } from '../contexts/FiltersContext';
import dayjs from 'dayjs';
import Icon from './Icon';
import Button from './Button';
import '../styles/DateTimeRangeFilter.css';

const DateTimeRangeFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(dayjs());

  // Initialize from existing filter
  useEffect(() => {
    if (filters.dateTimeRange) {
      setSelectedDate(dayjs(filters.dateTimeRange.start));
    }
  }, []);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleApply = () => {
    if (selectedDate) {
      // Set filter to cover the entire selected day (start to end of day)
      updateFilter('dateTimeRange', {
        start: selectedDate.startOf('day').toDate(),
        end: selectedDate.endOf('day').toDate(),
      });
    }
  };

  const renderCalendar = () => {
    const startOfMonth = currentMonth.startOf('month');
    const endOfMonth = currentMonth.endOf('month');
    const startDate = startOfMonth.startOf('week');
    const endDate = endOfMonth.endOf('week');

    const calendar = [];
    let day = startDate;

    while (day.isBefore(endDate, 'day') || day.isSame(endDate, 'day')) {
      const week = [];
      for (let i = 0; i < 7; i++) {
        week.push(day);
        day = day.add(1, 'day');
      }
      calendar.push(week);
    }

    return calendar;
  };

  const isDateSelected = (date) => {
    if (selectedDate && date.isSame(selectedDate, 'day')) return true;
    return false;
  };

  return (
    <div className="datetime-range-filter">
      {/* Selected Date Display */}
      <div className="datetime-selected-display">
        {selectedDate ? (
          <h2>{selectedDate.format('MMM D, YYYY')}</h2>
        ) : (
          <h2>Select a date</h2>
        )}
      </div>

      {/* Calendar */}
      <div className="datetime-calendar-container">
        {/* Month/Year Header with Navigation */}
        <div className="datetime-calendar-header">
          <button
            className="datetime-nav-button"
            onClick={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}
          >
            <Icon name="chevron_left" />
          </button>
          <div className="datetime-month-selector">
            <span className="datetime-month-year">
              {currentMonth.format('MMMM YYYY')}
            </span>
            <Icon name="keyboard_arrow_down" className="datetime-month-arrow" />
          </div>
          <button
            className="datetime-nav-button"
            onClick={() => setCurrentMonth(currentMonth.add(1, 'month'))}
          >
            <Icon name="chevron_right" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="datetime-calendar">
          {/* Weekday Headers */}
          <div className="datetime-weekdays">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
              <div key={idx} className="datetime-weekday">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="datetime-days">
            {renderCalendar().map((week, weekIdx) => (
              <React.Fragment key={weekIdx}>
                {week.map((day, dayIdx) => {
                  const isCurrentMonth = day.isSame(currentMonth, 'month');
                  const isToday = day.isSame(dayjs(), 'day');
                  const isSelected = isDateSelected(day);

                  return (
                    <button
                      key={dayIdx}
                      className={`datetime-day ${!isCurrentMonth ? 'outside-month' : ''} ${
                        isToday ? 'today' : ''
                      } ${isSelected ? 'selected-start' : ''}`}
                      onClick={() => handleDateSelect(day)}
                      disabled={!isCurrentMonth}
                    >
                      {day.date()}
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Button */}
      {selectedDate && (
        <div className="datetime-apply-container">
          <Button
            variant="primary"
            onClick={handleApply}
            className="datetime-apply-button"
          >
            Apply Filter
          </Button>
        </div>
      )}
    </div>
  );
};

export default DateTimeRangeFilter;
