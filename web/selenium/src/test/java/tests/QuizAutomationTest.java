package tests;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import static org.junit.Assert.*;

public class QuizAutomationTest {

    WebDriver driver;

    @Before
    public void setUp() {
        // Path to ChromeDriver (skip if already added to PATH)
        System.setProperty("webdriver.chrome.driver", "/opt/homebrew/bin/chromedriver");

        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    @Test
    public void testLandingPage() {
        // Step 1: Launch the quiz URL
        driver.get("file:///Users/alveera/Desktop/MYDYNAMICQUIZ/web/index.html");
        // 👆 Replace with your actual file path or deployed URL

        // Step 2: Verify the title
        String actualTitle = driver.getTitle();
        String expectedTitle = "Dynamic Quiz Application"; // change if your HTML title is different

        System.out.println("Page Title: " + actualTitle);
        System.out.println("Current URL: " + driver.getCurrentUrl());

        // Step 3: Assertion
        assertEquals(expectedTitle, actualTitle);
    }

    @After
    public void tearDown() {
        driver.quit();
    }
}
