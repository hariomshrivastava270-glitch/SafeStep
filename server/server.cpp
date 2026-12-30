
#include "crow.h"
#include <iostream>

int main()
{
    crow::SimpleApp app;

    CROW_ROUTE(app, "/")([]()
    {
        return "SafeStep backend is running!";
    });

    app.bindaddr("127.0.0.1")
       .port(18080)
       .run();

    return 0;
}
