@smoke @saved-destination
Feature: Save a destination for later
  As a visitor planning a trip to Samosir
  I want to save Pulau Tao from the explore page
  So that I can find it in my saved destinations

  Scenario: Save Pulau Tao from Jelajah
    Given user is on Beranda
    When user clicks on Jelajah page
    Then user search Pulau Tao
    And user click Heart icon on Pulau Tao place's card
    And heart icon change from white to red color
    Then user click on Tersimpan page
    And Pulau Tao place's card already saved on Tersimpan page
