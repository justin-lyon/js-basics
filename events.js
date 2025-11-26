const eventPhases = [
  {
    name: 'NONE', value: Event.NONE, notes: `Rare. Events that haven't been dispatched yet or have finished dispatching.`, icon: '❌'
  },
  {
    name: 'CAPTURING_PHASE', value: Event.CAPTURING_PHASE, notes: `The event is being propagated through the target's ancestors in the capturing phase.`, icon: '⬇️'
  },
  {
    name: 'AT_TARGET', value: Event.AT_TARGET, notes: `The event has reached the target element.`, icon: '🎯'
  },
  {
    name: 'BUBBLING_PHASE', value: Event.BUBBLING_PHASE, notes: `The event is propagating back up through the target's ancestors in the bubbling phase.`, icon: '⬆️'
  }
];

const logEvent = (elementId) => {
  return (event) => {
    const phase = eventPhases.find(p => p.value === event.eventPhase);
    if (!phase) return;


    console.log(`Event on ${elementId} - Phase: ${event.eventPhase}`, phase.name, phase.icon);
  }
}

const main = () => {
  console.table(eventPhases);

  document.querySelectorAll('.bubble.parent').forEach(element => {
    element.addEventListener('click', logEvent('.bubble.parent'));
  });
  document.querySelectorAll('.bubble .btn').forEach(element => {
    element.addEventListener('click', logEvent('.bubble.btn'));
  });

  document.querySelectorAll('.capture.parent').forEach(element => {
    element.addEventListener('click', logEvent('.capture.parent'), true);
  });
  document.querySelectorAll('.capture.btn').forEach(element => {
    element.addEventListener('click', logEvent('.capture.btn'), true);
  });
};

main();