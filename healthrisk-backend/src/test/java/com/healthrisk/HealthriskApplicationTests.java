package com.healthrisk;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Basic smoke test - just checks that the Spring application context
 * starts up correctly with all beans wired together.
 *
 * NOTE: This test requires a reachable MySQL database (see application.properties).
 */
@SpringBootTest
class HealthriskApplicationTests {

    @Test
    void contextLoads() {
        // If this test passes, it means Spring Boot was able to start
        // and wire together all controllers, services, and repositories.
    }
}
