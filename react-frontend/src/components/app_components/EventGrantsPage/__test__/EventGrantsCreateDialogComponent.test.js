import React from "react";
import { render, screen } from "@testing-library/react";

import EventGrantsCreateDialogComponent from "../EventGrantsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders eventGrants create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <EventGrantsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("eventGrants-create-dialog-component")).toBeInTheDocument();
});
