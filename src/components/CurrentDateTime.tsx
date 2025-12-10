import React, { useState, useEffect } from "react";
import { Typography } from "@mui/material";

interface CurrentDateTimeProps {
  format?: Intl.DateTimeFormatOptions; // optional custom format
  interval?: number; // update interval in milliseconds
}

const CurrentDateTime: React.FC<CurrentDateTimeProps> = ({
  format,
  interval = 1000, // default update every 1 second
}) => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, interval);

    return () => clearInterval(timer); 
  }, [interval]);

  return (
    <Typography variant="body1">
      {dateTime.toLocaleString(undefined, format)}
    </Typography>
  );
};

export default CurrentDateTime;
