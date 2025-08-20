import React from 'react'

function Terms() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Conditions Générales de Vente</h1>

      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', lineHeight: '1.8' }}>
        <div style={{ background: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: '8px', padding: '15px', marginBottom: '30px' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#856404' }}>
            <i className="fas fa-exclamation-triangle" style={{ marginRight: '8px' }}></i>
            <strong>Important :</strong> Ces conditions générales sont fournies à titre d'exemple. 
            Il est fortement recommandé de faire réviser ce document par un juriste spécialisé 
            avant toute utilisation commerciale.
          </p>
        </div>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>1. Objet</h2>
          <p>
            Les présentes conditions générales de vente (CGV) régissent les relations contractuelles 
            entre Zymora SAS, société par actions simplifiée au capital de 100 000 euros, 
            immatriculée au RCS de Paris sous le numéro 123 456 789, dont le siège social est situé 
            123 Avenue des Champs-Élysées, 75008 Paris, France (ci-après "Zymora" ou "le Vendeur") 
            et toute personne physique ou morale souhaitant effectuer un achat via le site internet 
            www.zymora.com (ci-après "l'Acheteur" ou "le Client").
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>2. Acceptation des conditions</h2>
          <p>
            L'acceptation des présentes CGV est matérialisée par le fait de cocher la case 
            "J'accepte les conditions générales de vente" lors du processus de commande. 
            Cette acceptation emporte adhésion entière et sans réserve de l'Acheteur à 
            l'ensemble des présentes CGV.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>3. Produits et services</h2>
          <p>
            Zymora propose à la vente une large gamme de produits dans les catégories suivantes :
          </p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Électronique et informatique</li>
            <li>Mode et accessoires</li>
            <li>Maison et jardin</li>
            <li>Sport et loisirs</li>
            <li>Beauté et santé</li>
            <li>Automobile</li>
          </ul>
          <p style={{ marginTop: '15px' }}>
            Les produits proposés sont ceux figurant sur le site www.zymora.com au jour de la consultation 
            par l'Acheteur et dans la limite des stocks disponibles.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>4. Commandes</h2>
          <h3 style={{ color: '#1a365d', marginBottom: '15px' }}>4.1 Processus de commande</h3>
          <p>
            Pour passer commande, l'Acheteur doit suivre le processus d'achat en ligne proposé sur le site, 
            à savoir :
          </p>
          <ol style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Sélection du ou des produits</li>
            <li>Ajout au panier</li>
            <li>Vérification du contenu du panier</li>
            <li>Identification ou création d'un compte client</li>
            <li>Validation des informations de livraison</li>
            <li>Choix du mode de livraison</li>
            <li>Choix du mode de paiement</li>
            <li>Acceptation des présentes CGV</li>
            <li>Confirmation de la commande et paiement</li>
          </ol>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>4.2 Confirmation de commande</h3>
          <p>
            Toute commande passée sur le site www.zymora.com fait l'objet d'un accusé de réception 
            par courrier électronique confirmant l'enregistrement de la commande.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>5. Prix</h2>
          <p>
            Les prix des produits vendus sur le site sont indiqués en euros, toutes taxes comprises (TTC), 
            hors frais de livraison. Les frais de livraison sont indiqués avant la validation définitive 
            de la commande.
          </p>
          <p style={{ marginTop: '15px' }}>
            Zymora se réserve le droit de modifier ses prix à tout moment. Toutefois, les produits seront 
            facturés sur la base des tarifs en vigueur au moment de l'enregistrement des commandes.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>6. Paiement</h2>
          <p>
            Le paiement des commandes s'effectue par carte bancaire (Visa, Mastercard, American Express) 
            ou via PayPal. Le paiement est exigible immédiatement lors de la commande.
          </p>
          <p style={{ marginTop: '15px' }}>
            Les données de paiement sont protégées par un système de cryptage SSL. Zymora ne conserve 
            aucune donnée bancaire sur ses serveurs.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>7. Livraison</h2>
          <h3 style={{ color: '#1a365d', marginBottom: '15px' }}>7.1 Zones de livraison</h3>
          <p>
            Les livraisons sont effectuées en France métropolitaine, en Corse et dans les DOM-TOM, 
            ainsi que dans l'Union Européenne.
          </p>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.2 Délais de livraison</h3>
          <p>
            Les délais de livraison varient selon le mode de livraison choisi :
          </p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li><strong>Livraison standard :</strong> 3 à 5 jours ouvrés</li>
            <li><strong>Livraison express :</strong> 24 à 48 heures</li>
            <li><strong>Livraison économique :</strong> 5 à 7 jours ouvrés</li>
          </ul>

          <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>7.3 Frais de livraison</h3>
          <p>
            La livraison est gratuite pour toute commande supérieure à 50€. 
            En dessous de ce montant, des frais de livraison de 5,99€ s'appliquent.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>8. Droit de rétractation</h2>
          <p>
            Conformément aux dispositions du Code de la consommation, l'Acheteur dispose d'un délai 
            de 14 jours francs pour exercer son droit de rétractation sans avoir à justifier de motifs 
            ni à payer de pénalités.
          </p>
          <p style={{ marginTop: '15px' }}>
            Ce délai court à compter de la réception des produits. En cas de commande portant sur 
            plusieurs produits livrés séparément, le délai court à compter de la réception du dernier produit.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>9. Garanties</h2>
          <p>
            Tous les produits vendus par Zymora bénéficient de la garantie légale de conformité 
            et de la garantie contre les vices cachés, dans les conditions prévues par le Code civil.
          </p>
          <p style={{ marginTop: '15px' }}>
            En outre, certains produits peuvent bénéficier d'une garantie commerciale du fabricant, 
            dont les conditions sont précisées dans la documentation accompagnant le produit.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>10. Responsabilité</h2>
          <p>
            Zymora s'engage à apporter le plus grand soin à l'exécution des commandes et à la qualité 
            des produits vendus. Toutefois, sa responsabilité ne saurait être engagée en cas de :
          </p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Mauvaise utilisation du produit par l'Acheteur</li>
            <li>Usure normale du produit</li>
            <li>Force majeure ou cas fortuit</li>
            <li>Fait du prince</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>11. Données personnelles</h2>
          <p>
            Les informations personnelles recueillies lors de la commande font l'objet d'un traitement 
            informatique destiné à la gestion des commandes et de la relation client. 
            Elles sont destinéesà Zymora et ne sont pas transmises à des tiers sans le consentement de l'Acheteur.
          </p>
          <p style={{ marginTop: '15px' }}>
            Conformément à la loi "Informatique et Libertés" et au RGPD, l'Acheteur dispose d'un droit 
            d'accès, de rectification, de suppression et de portabilité de ses données personnelles. 
            Pour exercer ces droits, il peut contacter Zymora à l'adresse : contact@zymora.com
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>12. Propriété intellectuelle</h2>
          <p>
            Tous les éléments du site www.zymora.com sont et restent la propriété intellectuelle et 
            exclusive de Zymora. Nul n'est autorisé à reproduire, exploiter, rediffuser, ou utiliser 
            à quelque titre que ce soit, même partiellement, des éléments du site qu'ils soient logiciels, 
            visuels ou sonores.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>13. Droit applicable et juridiction</h2>
          <p>
            Les présentes CGV sont soumises à la loi française. En cas de litige, et après échec de 
            toute tentative de recherche d'une solution amiable, les tribunaux français seront seuls compétents.
          </p>
        </section>

        <section>
          <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>14. Contact</h2>
          <p>
            Pour toute question relative aux présentes CGV, l'Acheteur peut contacter Zymora :
          </p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li><strong>Par email :</strong> contact@zymora.com</li>
            <li><strong>Par téléphone :</strong> 01 23 45 67 89</li>
            <li><strong>Par courrier :</strong> Zymora SAS, 123 Avenue des Champs-Élysées, 75008 Paris</li>
          </ul>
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

export default Terms
