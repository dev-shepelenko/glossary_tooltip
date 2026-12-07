<?php

namespace Drupal\glossary_tooltip\Form;

use Drupal\Core\Form\ConfigFormBase;
use Drupal\Core\Form\FormStateInterface;

/**
 * Settings form for the Glossary Tooltip module.
 */
class SettingsForm extends ConfigFormBase {

  /**
   * {@inheritdoc}
   */
  public function getFormId(): string {
    return 'glossary_tooltip_settings';
  }

  /**
   * {@inheritdoc}
   */
  protected function getEditableConfigNames(): array {
    return ['glossary_tooltip.settings'];
  }

  /**
   * {@inheritdoc}
   */
  public function buildForm(array $form, FormStateInterface $form_state): array {
    $form['highlight'] = [
      '#type' => 'radios',
      '#title' => $this->t('Highlight'),
      '#options' => [
        'first_occurrence' => $this->t('Only the first occurrence of a term'),
        'every_occurrence' => $this->t('Every occurrence'),
      ],
      '#config_target' => 'glossary_tooltip.settings:highlight',
    ];

    return parent::buildForm($form, $form_state);
  }

}
