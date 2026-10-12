import { useTab } from "@/lib/tab";
import { useState } from "react";
import { Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";
import { Typography, Button, Tabs, Tab } from "@/components/ui";
import { AddFilled } from "@fluentui/react-icons";
import { tabs } from "./lib";
import { TaskMiniCard } from "@/components/feature";
import { myTasksData, assignedTasksData } from "./data";

export default function Tasks() {
  const { tab, onChange } = useTab(1);

  const [myTasks, setMyTasks] = useState(myTasksData);
  const [assignedTasks, setAssignedTasks] = useState(assignedTasksData);

  function handleTabChange(/** @type {number} */ tab) {
    onChange(tab);
  }

  function toggleMyTask(/** @type {number} */ index) {
    setMyTasks((prev) =>
      prev.map((task, i) => (i === index ? { ...task, completed: !task.completed } : task)),
    );
  }

  function toggleAssignedTask(/** @type {number} */ index) {
    setAssignedTasks((prev) =>
      prev.map((task, i) => (i === index ? { ...task, completed: !task.completed } : task)),
    );
  }

  return (
    <Stack gap={spacingTokens.md}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h1" fontWeight={600}>
          Tasks
        </Typography>
        <Button startContent={<AddFilled />}>Create Task</Button>
      </Stack>

      <Tabs tabs={tabs} onChange={handleTabChange} active={tab} round={5}>
        {/* My Tasks */}
        <Tab tabKey={1} activeTab={tab}>
          <Stack gap={spacingTokens.sm}>
            {myTasks.map((task, index) => (
              <TaskMiniCard key={index} {...task} onCheck={() => toggleMyTask(index)} round={6} />
            ))}
          </Stack>
        </Tab>

        {/* Assigned Tasks */}
        <Tab tabKey={2} activeTab={tab}>
          <Stack gap={spacingTokens.sm}>
            {assignedTasks.map((task, index) => (
              <TaskMiniCard
                key={index}
                {...task}
                onCheck={() => toggleAssignedTask(index)}
                round={6}
              />
            ))}
          </Stack>
        </Tab>
      </Tabs>
    </Stack>
  );
}
