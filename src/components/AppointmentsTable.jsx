import React, { useState, useMemo } from 'react';
import { useFilters } from '../contexts/FiltersContext';
import PageHeader from './PageHeader';
import FilterHeader from './FilterHeader';
import FilterFlyout from './FilterFlyout';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import PinnedCollectLayer from './PinnedCollectLayer';
import IconButton from './IconButton';
import dayjs from 'dayjs';
import '../styles/AppointmentsTable.css';

const AppointmentsTableContent = () => {
  const { filters, activeView } = useFilters();

  // Generate realistic appointment data
  const generateAppointments = () => {
    const patientNames = [
      'Malik Jones', 'Avery Baker', 'Dakota King', 'Justice Cook', 'Skylar Green',
      'Lyric Ward', 'Messiah Bell', 'Karter Gray', 'Reign Price', 'Kamari Long',
      'Yazmin Nelson', 'Zavier Carter', 'Phoenix Lee', 'River Martin', 'Sage Wilson',
      'Quinn Davis', 'Taylor Brown', 'Morgan White', 'Jordan Harris', 'Casey Clark',
      'Riley Lewis', 'Avery Young', 'Parker Hall', 'Emerson King', 'Drew Wright',
      'Blake Scott', 'Cameron Green', 'Alexis Adams', 'Dylan Baker', 'Jamie Nelson'
    ];

    const generatePatientDetails = (name) => {
      const age = Math.floor(Math.random() * 60) + 20;
      const genders = ['Male', 'Female', 'Non-binary'];
      const languages = ['English', 'Spanish', 'French', 'Mandarin', 'Arabic'];
      const cities = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ'];
      
      const randomPhone = () => `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
      const randomDate = () => {
        const month = Math.floor(Math.random() * 12) + 1;
        const day = Math.floor(Math.random() * 28) + 1;
        const year = new Date().getFullYear() - age;
        return `${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}/${year}`;
      };
      const randomAddress = () => {
        const num = Math.floor(Math.random() * 9999) + 1;
        const streets = ['Main St', 'Oak Ave', 'Elm St', 'Maple Dr', 'Pine Rd', 'Cedar Ln'];
        const city = cities[Math.floor(Math.random() * cities.length)];
        return `${num} ${streets[Math.floor(Math.random() * streets.length)]}, ${city} ${Math.floor(Math.random() * 90000) + 10000}`;
      };
      const randomEmail = () => {
        const namePart = name.toLowerCase().replace(' ', '.');
        return `${namePart}@example.com`;
      };

      return {
        name,
        age,
        dateOfBirth: randomDate(),
        gender: genders[Math.floor(Math.random() * genders.length)],
        phone: randomPhone(),
        primaryLanguage: languages[Math.floor(Math.random() * languages.length)],
        address: randomAddress(),
        email: randomEmail()
      };
    };

    const insuranceProviders = [
      'Metro Health Services',
      'NF-Travelers Auto Insurance',
      'AARP Medicare Supplement',
      'Empire State Health',
      'SafeWay Insurance Co.',
      'New York Independent',
      'Evergreen State Health',
      'ClearPath Insurance Co.',
      'United Senior Medicare Plans',
      'UB-United Healthcare',
      'Blue Shield Health',
      'State Farm Auto Insurance',
      'BCBS South Carolina',
      'Self-Pay (No Insurance)',
      'Excellus BCBS Medicare',
      'Aetna Health Plans',
      'Cigna Healthcare',
      'Humana Medicare Advantage',
      'Kaiser Permanente',
      'Anthem Blue Cross'
    ];

    const tags = ['Active Payment Plans', 'Pending Payment Plans', 'Payment Complete', 'Requires Follow-up'];
    
    const appointments = [];
    let id = 1;

    // Generate appointments for today and next 2 days (3 days total)
    for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
      const appointmentDate = dayjs().add(dayOffset, 'day');
      
      // Generate appointments for each time slot (8:00 AM - 5:45 PM)
      for (let hour = 8; hour <= 17; hour++) {
        // Generate appointments at 0, 15, 30, and 45 minute marks
        for (let minute of [0, 15, 30, 45]) {
          const isPM = hour >= 12;
          const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
          const time = `${displayHour}:${minute.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`;
          
          // 1-2 appointments per time slot (to avoid overcrowding)
          const count = Math.floor(Math.random() * 2) + 1;
          for (let i = 0; i < count; i++) {
          const hasCharges = Math.random() > 0.3;
          const hasBalance = Math.random() > 0.4;
          const chargeTypes = [];
          
          // Generate charge amounts
          const copayAmount = hasCharges && Math.random() > 0.5 ? Math.floor(Math.random() * 50) + 10 : 0;
          const deductibleAmount = hasCharges && Math.random() > 0.5 ? Math.floor(Math.random() * 150) + 20 : 0;
          const balanceAmount = hasBalance ? Math.floor(Math.random() * 100) + 10 : 0;
          
          if (copayAmount > 0) chargeTypes.push(`Copay $${copayAmount.toFixed(2)}`);
          if (deductibleAmount > 0) chargeTypes.push(`Deductible $${deductibleAmount.toFixed(2)}`);
          
          const chargesDetails = {
            copay: copayAmount,
            deductible: deductibleAmount,
            balance: balanceAmount
          };

          // Generate message status data
          const messageRandom = Math.random();
          const messageData = {
            hasMessage: messageRandom > 0.1, // 90% have messages
            messageSent: messageRandom > 0.1,
            messageReceived: messageRandom > 0.4, // 60% received
            messageFailed: messageRandom > 0.1 && messageRandom <= 0.2, // 10% failed
          };

          // Generate notes status data
          const notesRandom = Math.random();
          const notesData = {
            notesCount: notesRandom > 0.3 ? Math.floor(Math.random() * 5) + 1 : 0, // 70% have notes
            unreadNotesCount: notesRandom > 0.3 && notesRandom <= 0.5 ? Math.floor(Math.random() * 3) + 1 : 0, // ~20% unread
          };

          // Generate insurance data (always 2 insurances per appointment)
          const numInsurances = 2;
          const insurances = [];
          const usedInsuranceIndices = new Set();
          const priorities = ['primary', 'secondary', 'tertiary'];
          const statuses = ['active', 'inconclusive', 'failed'];
          
          for (let j = 0; j < numInsurances; j++) {
            let insuranceIndex;
            do {
              insuranceIndex = Math.floor(Math.random() * insuranceProviders.length);
            } while (usedInsuranceIndices.has(insuranceIndex));
            usedInsuranceIndices.add(insuranceIndex);
            
            insurances.push({
              name: insuranceProviders[insuranceIndex],
              status: statuses[Math.floor(Math.random() * statuses.length)],
              priority: priorities[j] || 'primary'
            });
          }

          // Generate alert details
          const possibleAlerts = [
            'Patient has no remaining Annual Visits',
            'Last Claim Denied',
            'High Balance',
            'Insurance verification pending',
            'Prior Authorization Required',
            'Missing Patient Information',
            'Overdue Payment'
          ];
          // Generate 0-4 alerts (some rows can have no alerts)
          const numAlerts = Math.floor(Math.random() * 5); // 0, 1, 2, 3, or 4
          const alertDetails = [];
          const usedAlerts = new Set();
          for (let j = 0; j < numAlerts; j++) {
            let alertIndex;
            do {
              alertIndex = Math.floor(Math.random() * possibleAlerts.length);
            } while (usedAlerts.has(alertIndex));
            usedAlerts.add(alertIndex);
            alertDetails.push(possibleAlerts[alertIndex]);
          }

          const patientName = patientNames[Math.floor(Math.random() * patientNames.length)];
          
          appointments.push({
            id: id++,
            time,
            date: appointmentDate.format('YYYY-MM-DD'), // Store date for filtering
            patient: patientName,
            patientDetails: generatePatientDetails(patientName),
            alerts: numAlerts,
            alertDetails: alertDetails,
            insurances: insurances,
            charges: chargeTypes,
            balance: balanceAmount > 0 ? `Balance $${balanceAmount.toFixed(2)}` : '',
            chargesDetails: chargesDetails,
            tags: [tags[Math.floor(Math.random() * tags.length)]],
            // Message and notes data
            ...messageData,
            ...notesData
          });
        }
      }
      }
    }

    return appointments;
  };

  const [appointments] = useState(generateAppointments());

  // Calculate counts for tabs
  const todayAppointmentsCount = useMemo(() => {
    const today = dayjs().format('YYYY-MM-DD');
    return appointments.filter(apt => apt.date === today).length;
  }, [appointments]);

  const allAppointmentsCount = appointments.length;

  // Generate time groups based on appointments (grouped by hour only)
  const generateTimeGroups = () => {
    const groups = [];
    for (let hour = 8; hour <= 17; hour++) {
      const isPM = hour >= 12;
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const timeStr = `${displayHour}:00 ${isPM ? 'pm' : 'am'}`;
      
      // Filter all appointments that start within this hour (e.g., 8:00, 8:15, 8:30, 8:45)
      const groupAppointments = appointments.filter(apt => {
        const aptTime = apt.time.toLowerCase();
        const hourPattern = `${displayHour}:`;
        const periodPattern = isPM ? 'pm' : 'am';
        return aptTime.startsWith(hourPattern) && aptTime.includes(periodPattern);
      });
      
      if (groupAppointments.length > 0) {
        groups.push({
          time: timeStr,
          count: groupAppointments.length,
          expanded: true
        });
      }
    }
    return groups;
  };

  const [timeGroups, setTimeGroups] = useState(generateTimeGroups());

  const toggleGroup = (index) => {
    setTimeGroups(prev => prev.map((group, i) => 
      i === index ? { ...group, expanded: !group.expanded } : group
    ));
  };

  // Filter appointments based on active filters
  const filteredAppointments = useMemo(() => {
    const today = dayjs().format('YYYY-MM-DD');
    
    return appointments.filter(appointment => {
      // VIEW FILTER: Show based on active view (all vs today)
      if (activeView === 'today' && !filters.dateTimeRange) {
        // "Check-in Today" tab: show only today's appointments (unless date filter overrides)
        if (appointment.date !== today) {
          return false;
        }
      }
      // If activeView === 'all', show all dates by default (unless date filter applies)
      
      // Date and Time Range filter (when explicitly set)
      if (filters.dateTimeRange) {
        // Parse appointment time
        const [timePart, period] = appointment.time.split(' ');
        const [hourStr, minuteStr] = timePart.split(':');
        let hour = parseInt(hourStr);
        const minute = parseInt(minuteStr);

        if (period === 'PM' && hour !== 12) {
          hour += 12;
        } else if (period === 'AM' && hour === 12) {
          hour = 0;
        }

        // Create a date object for comparison using appointment's actual date
        const appointmentDate = dayjs(appointment.date).hour(hour).minute(minute).second(0);
        const filterStart = dayjs(filters.dateTimeRange.start);
        const filterEnd = dayjs(filters.dateTimeRange.end);

        // Compare using isAfter and isBefore with inclusive checks
        if (appointmentDate.isBefore(filterStart) || appointmentDate.isAfter(filterEnd)) {
          return false;
        }
      }

      // Add more filter conditions here as they are implemented
      // Example: if (filters.patient) { ... }

      return true;
    });
  }, [appointments, filters, activeView]);

  // Sort appointments by date + time for "All Appointments" view
  const sortedAppointments = useMemo(() => {
    if (activeView !== 'all') return filteredAppointments;
    
    return [...filteredAppointments].sort((a, b) => {
      // First sort by date
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }
      // Then by time
      const timeA = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD h:mm a');
      const timeB = dayjs(`${b.date} ${b.time}`, 'YYYY-MM-DD h:mm a');
      return timeA.isBefore(timeB) ? -1 : 1;
    });
  }, [filteredAppointments, activeView]);

  // Regenerate time groups based on filtered appointments
  const filteredTimeGroups = useMemo(() => {
    const groups = [];
    for (let hour = 8; hour <= 17; hour++) {
      const isPM = hour >= 12;
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const timeStr = `${displayHour}:00 ${isPM ? 'pm' : 'am'}`;
      
      // Filter all appointments that start within this hour
      const groupAppointments = filteredAppointments.filter(apt => {
        const aptTime = apt.time.toLowerCase();
        const hourPattern = `${displayHour}:`;
        const periodPattern = isPM ? 'pm' : 'am';
        return aptTime.startsWith(hourPattern) && aptTime.includes(periodPattern);
      });
      
      if (groupAppointments.length > 0) {
        const existingGroup = timeGroups.find(g => g.time === timeStr);
        groups.push({
          time: timeStr,
          count: groupAppointments.length,
          expanded: existingGroup ? existingGroup.expanded : true
        });
      }
    }
    return groups;
  }, [filteredAppointments, timeGroups]);

  return (
    <div className="appointments-table">
      <PageHeader 
        allAppointmentsCount={allAppointmentsCount}
        todayAppointmentsCount={todayAppointmentsCount}
      />
      <FilterHeader />
      <FilterFlyout />
      <div className="table-shell">
        <div className="scroll-viewport">
          <div className="scrollable-content">
            <TableHeader showDateTimeColumn={activeView === 'all'} />
            <div className="table-body">
              {activeView === 'all' ? (
                // Flat list for "All Appointments" - no grouping
                sortedAppointments.map((appointment) => (
                  <TableRow 
                    key={appointment.id} 
                    appointment={appointment} 
                    showCombinedDateTime={true}
                  />
                ))
              ) : (
                // Grouped view for "Check-in Today"
                filteredTimeGroups.map((group, groupIndex) => {
                  // Extract hour and period from group time (e.g., "8:00 am" -> hour: "8", period: "am")
                  const [hourPart, period] = group.time.split(' ');
                  const hourStr = hourPart.split(':')[0];
                  
                  // Filter appointments that start within this hour
                  const groupAppointments = filteredAppointments.filter(apt => {
                    const aptTime = apt.time.toLowerCase();
                    return aptTime.startsWith(`${hourStr}:`) && aptTime.includes(period);
                  });
                  
                  return (
                    <div key={groupIndex} className="time-group">
                      <div 
                        className="time-group-header" 
                        onClick={() => toggleGroup(groupIndex)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className={`time-group-chevron ${!group.expanded ? 'collapsed' : ''}`}>
                          <IconButton 
                            iconName="keyboard_arrow_down"
                            variant="transparent"
                          />
                        </div>
                        <span className="time-group-text">
                          {group.time} ({group.count})
                        </span>
                      </div>
                      {group.expanded && groupAppointments.map((appointment) => (
                        <TableRow key={appointment.id} appointment={appointment} />
                      ))}
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <PinnedCollectLayer 
            appointments={filteredAppointments} 
            timeGroups={filteredTimeGroups}
            activeView={activeView}
          />
        </div>
      </div>
    </div>
  );
};

export default AppointmentsTableContent;
