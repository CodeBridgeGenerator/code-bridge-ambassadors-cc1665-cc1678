import React from "react";
import { render, screen } from "@testing-library/react";

import AmbassadorsCreateDialogComponent from "../AmbassadorsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders ambassadors create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AmbassadorsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("ambassadors-create-dialog-component")).toBeInTheDocument();
});
