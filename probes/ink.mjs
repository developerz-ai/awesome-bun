import { render, Text } from "ink";
import React from "react";
const a = render(React.createElement(Text, null, "hi"));
a.unmount();
