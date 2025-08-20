import React from 'react'

function PrivacyPolicy() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Politique de Confidentialité</h1>

      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', lineHeight: '1.8' }}>
        <div style={{ background: '#d1ecf1', border: '1px solid #bee5eb', borderRadius: '8px', padding: '15px', marginBottom: '30px' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#0c5460' }}>
            <i className="fas fa-info-circle" style={{ marginRight: '8px' }}></i>
            <strong>Information :</strong> Cette politique de confidentialité est conforme au RGPD. 
            Il est recommandé de la faire réviser par un expert en protection des données.
          </p>
        </div>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>1. Responsable du traitement</h2>
          <p>
            Zymora SAS, société par actions simplifiée au capital de 100 000 euros, immatriculée au RCS 
            de Paris sous le numéro 123 456 789, dont le siège social est situé 123 Avenue des Champs-Élysées, 
            75008 Paris, France, est responsable du traitement de vos données personnelles.
          </p>
          <p style={{ marginTop: '15px' }}>
            <strong>Contact :</strong> dpo@zymora.com
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>2. Données collectées</h2>
          <p>Nous collectons les données suivantes :</p>
          
          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>2.1 Données d'identification</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Nom et prénom</li>
            <li>Adresse email</li>
            <li>Numéro de téléphone</li>
            <li>Date de naissance (optionnelle)</li>
          </ul>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>2.2 Données de livraison</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Adresses de livraison et de facturation</li>
            <li>Instructions de livraison</li>
          </ul>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>2.3 Données de navigation</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Adresse IP</li>
            <li>Type de navigateur</li>
            <li>Pages visitées</li>
            <li>Durée de visite</li>
            <li>Cookies et traceurs</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>3. Finalités du traitement</h2>
          <p>Vos données sont traitées pour les finalités suivantes :</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Gestion des commandes et livraisons</li>
            <li>Service client et support technique</li>
            <li>Gestion des retours et remboursements</li>
            <li>Prévention de la fraude</li>
            <li>Amélioration de nos services</li>
            <li>Marketing et communication (avec votre consentement)</li>
            <li>Respect des obligations légales</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>4. Base légale</h2>
          <p>Le traitement de vos données repose sur :</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li><strong>L'exécution du contrat :</strong> pour la gestion des commandes</li>
            <li><strong>L'intérêt légitime :</strong> pour l'amélioration de nos services</li>
            <li><strong>Le consentement :</strong> pour les communications marketing</li>
            <li><strong>L'obligation légale :</strong> pour la comptabilité et les obligations fiscales</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>5. Destinataires des données</h2>
          <p>Vos données peuvent être transmises à :</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Nos prestataires de services (livraison, paiement, hébergement)</li>
            <li>Nos partenaires commerciaux (avec votre consentement)</li>
            <li>Les autorités compétentes (en cas d'obligation légale)</li>
          </ul>
          <p style={{ marginTop: '15px' }}>
            Tous nos prestataires sont soumis à des obligations contractuelles strictes de protection 
            des données personnelles.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>6. Durée de conservation</h2>
          <p>Nous conservons vos données pendant les durées suivantes :</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li><strong>Données de compte :</strong> jusqu'à suppression du compte + 3 ans</li>
            <li><strong>Données de commande :</strong> 10 ans (obligation comptable)</li>
            <li><strong>Données de navigation :</strong> 13 mois maximum</li>
            <li><strong>Données marketing :</strong> 3 ans après le dernier contact</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>7. Vos droits</h2>
          <p>Vous disposez des droits suivants :</p>
          
          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.1 Droit d'accès</h3>
          <p>Vous pouvez demander l'accès à vos données personnelles.</p>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.2 Droit de rectification</h3>
          <p>Vous pouvez demander la correction de vos données inexactes.</p>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.3 Droit à l'effacement</h3>
          <p>Vous pouvez demander la suppression de vos données dans certains cas.</p>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.4 Droit à la portabilité</h3>
          <p>Vous pouvez récupérer vos données dans un format structuré.</p>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.5 Droit d'opposition</h3>
          <p>Vous pouvez vous opposer au traitement de vos données à des fins marketing.</p>

          <p style={{ marginTop: '20px' }}>
            <strong>Pour exercer vos droits :</strong> dpo@zymora.com
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>8. Sécurité</h2>
          <p>
            Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger 
            vos données contre la perte, l'utilisation abusive, l'accès non autorisé, la divulgation, 
            l'altération ou la destruction.
          </p>
          <p style={{ marginTop: '15px' }}>
            Ces mesures incluent notamment :
          </p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Chiffrement des données sensibles</li>
            <li>Contrôle d'accès strict</li>
            <li>Surveillance continue des systèmes</li>
            <li>Formation du personnel</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>9. Cookies</h2>
          <p>
            Notre site utilise des cookies pour améliorer votre expérience de navigation. 
            Pour plus d'informations, consultez notre <a href="/cookies" style={{ color: '#1a365d' }}>politique des cookies</a>.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>10. Transferts internationaux</h2>
          <p>
            Certains de nos prestataires peuvent être situés en dehors de l'Union européenne. 
            Dans ce cas, nous nous assurons que des garanties appropriées sont mises en place 
            (clauses contractuelles types, décision d'adéquation).
          </p>
        </section>

        <section>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>11. Réclamations</h2>
          <p>
            Si vous estimez que le traitement de vos données personnelles constitue une violation 
            du RGPD, vous pouvez introduire une réclamation auprès de la CNIL :
          </p>
          <p style={{ marginTop: '15px' }}>
            <strong>CNIL</strong><br />
            3 Place de Fontenoy - TSA 80715<br />
            75334 PARIS CEDEX 07<br />
            Tél : 01 53 73 22 22<br />
            <a href="https://www.cnil.fr" style={{ color: '#1a365d' }}>www.cnil.fr</a>
          </p>
        </section>

        <div style={{ marginTop: '40px', padding: '20px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
            Dernière mise à jour : 15 janvier 2024
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
