
import { Settings } from '@mui/icons-material';
import {
  SpeedDial,
  SpeedDialAction
} from '@mui/material';

export default function GeneralSettings({ actions }) {

  // TODO 12: Dynamic Actions Overlay
  return (
    <SpeedDial
      ariaLabel="General Settings"
      sx={{
        position: 'fixed',
        bottom: 16,
        right: 16
      }}
      icon={<Settings />}
    >
      {actions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          tooltipOpen
          onClick={action.onClick}
        />
      ))}
    </SpeedDial>
  );
}
